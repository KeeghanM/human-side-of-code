import type { APIRoute } from 'astro'
import { getDetails, saveContact } from '../../../lib/brevo'
export const prerender = false

export const POST: APIRoute = async ({ request }) => {
  try {
    const { email } = await getDetails(request)
    if (!email) return new Response(null, { status: 400 })
    await saveContact(email, 2, {})
    return new Response(null, { status: 200 })
  } catch {
    return new Response(null, { status: 503 })
  }
}
