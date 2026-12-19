import { test } from 'node:test'
import assert from 'node:assert/strict'
import { enquiry } from '../src/lib/brevo.ts'

const submit = (kind, data) => {
  const body = new FormData()
  Object.entries({
    name: 'Studio Test',
    email: 'studio@example.org',
    ...data,
  }).forEach(([k, v]) => body.set(k, v))
  return enquiry(kind)({
    request: new Request('https://example.org', { method: 'POST', body }),
  })
}

test('Route enquiries without sending email', async (t) => {
  process.env.BREVO_API_KEY = 'test-only'
  const requests = []
  const mock = t.mock.method(globalThis, 'fetch', async (url, args) => {
    requests.push([url, JSON.parse(args.body)])
    return new Response(null, { status: 201 })
  })
  for (const [kind, id, data] of [
    [
      'contact',
      7,
      {
        service: 'engineering',
        message: 'Replace a spreadsheet',
        constraints: 'Next year',
      },
    ],
    ['contact', 7, { service: 'advisory', message: 'Review a quote' }],
    ['contact', 7, { service: 'cto', message: 'Help our delivery team' }],
    [
      'coaching',
      6,
      { 'current-role': 'Developer', 'struggling-with': 'Estimating' },
    ],
    [
      'academy',
      5,
      {
        'age-range': '22+',
        'modules': 'intro-to-coding',
        'why': 'Learn programming',
      },
    ],
  ]) {
    requests.length = 0
    assert.equal((await submit(kind, data)).status, 200)
    assert.equal(requests.length, 2)
    const [[url, mail], [, list]] = requests
    assert.ok(url.endsWith('/smtp/email'))
    assert.equal(mail.replyTo.email, 'studio@example.org')
    assert.equal(mail.to.length, 1)
    if (data.service === 'cto') assert.match(mail.subject, /Fractional CTO/)
    if (data.service === 'advisory')
      assert.match(mail.subject, /Two-day technical review/)
    assert.ok(!mail.cc)
    assert.deepEqual(list.listIds, [id])
    assert.ok(
      mail.textContent.includes(
        data.message || data['struggling-with'] || data.why
      )
    )
    if (data.constraints) assert.ok(mail.textContent.includes(data.constraints))
  }
  requests.length = 0
  for (const invalid of [
    {},
    { email: 'bad', message: 'test' },
    { message: 'text', website: 'spam' },
    { message: '  ' },
    { message: 'text', name: '' },
    { message: 'x'.repeat(4001) },
  ]) {
    assert.equal((await submit('contact', invalid)).status, 400)
  }
  assert.equal(requests.length, 0)
  mock.mock.mockImplementation(async () => new Response(null, { status: 500 }))
  assert.equal((await submit('contact', { message: 'hello' })).status, 503)
})
