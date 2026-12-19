const clean = (value: unknown, max: number) =>
  typeof value === 'string' && value.length <= max ? value.trim() : ''

export async function getDetails(request: Request) {
  const form = await request.formData()
  const field = (key: string, max = 200) => clean(form.get(key), max)
  const name = field('name', 100).replace(/[\r\n]/g, ' ')
  const email = field('email', 254)
  const valid = !form.get('website') && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  return { name, email: valid ? email : '', field }
}

async function post(endpoint: string, body: unknown) {
  const key = process.env.BREVO_API_KEY || import.meta.env?.BREVO_API_KEY
  if (!key) throw new Error('Mail service is not configured')
  const result = await fetch('https://api.brevo.com/v3/' + endpoint, {
    method: 'POST',
    headers: { 'api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(7500),
  })
  if (!result.ok) throw new Error('Mail service returned ' + result.status)
}

export const saveContact = (
  email: string,
  list: number,
  attributes: Record<string, string | boolean>
) =>
  post('contacts', { email, listIds: [list], attributes, updateEnabled: true })

const topics = {
  engineering: 'Software project',
  advisory: 'Two-day technical review',
  cto: 'Fractional CTO support',
  general: 'General enquiry',
  coaching: 'Coaching',
  academy: 'Academy interest',
}

export function enquiry(kind: 'contact' | 'coaching' | 'academy') {
  return async ({ request }: { request: Request }) => {
    const invalid = () => new Response(null, { status: 400 })
    try {
      const { name, email, field } = await getDetails(request)
      const topic = kind === 'contact' ? field('service') || 'general' : kind
      if (!email || !name || !Object.hasOwn(topics, topic)) return invalid()
      const message = field(
        kind === 'coaching'
          ? 'struggling-with'
          : kind === 'academy'
            ? 'why'
            : 'message',
        4000
      )
      if (!message) return invalid()
      const details: Record<string, string | boolean> = {}
      if (kind === 'coaching') {
        if (!field('current-role')) return invalid()
        Object.assign(details, {
          CURRENT_ROLE: field('current-role'),
          AREAS: field('areas'),
          STRUGGLING_WITH: message,
          AVAILABILITY: field('availability'),
        })
      }
      if (kind === 'academy') {
        if (!field('age-range') || !field('modules')) return invalid()
        Object.assign(details, {
          AGE_RANGE: field('age-range'),
          MODULES: field('modules'),
          WHY_INTERESTED: message,
          NEEDS_ASSISTANCE: field('needs-assistance') === 'on',
          NEEDS_EQUIPMENT: field('needs-equipment') === 'on',
        })
      }
      const extra = Object.entries(details)
        .filter(([, value]) => value !== message)
        .map(([label, value]) => label.replaceAll('_', ' ') + ': ' + value)
      const constraints = field('constraints', 220)
      await post('smtp/email', {
        sender: {
          name: 'Human Side of Code',
          email: 'hello@humansideofcode.org',
        },
        to: [{ name: 'Keeghan', email: 'keeghan@humansideofcode.org' }],
        replyTo: { email, name },
        subject: 'HuSOC · ' + topics[topic as keyof typeof topics],
        textContent: [
          name + ' <' + email + '>',
          '',
          message,
          '',
          constraints,
          ...extra,
        ].join('\n'),
      })
      // Delivery is authoritative. A list-sync issue must not prompt a duplicate enquiry.
      try {
        await saveContact(
          email,
          { contact: 7, academy: 5, coaching: 6 }[kind],
          {
            FIRSTNAME: name.split(' ')[0],
            LASTNAME: name.split(' ').slice(1).join(' '),
            ...details,
          }
        )
      } catch {
        console.warn('HuSOC list sync failed after successful delivery')
      }
      return new Response(null, { status: 200 })
    } catch {
      return new Response(null, { status: 503 })
    }
  }
}
