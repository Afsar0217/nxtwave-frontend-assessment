import Cookies from 'js-cookie'

const AUTH_URL =
  'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin'
const REFERRALS_URL =
  'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals'

function getAuthHeaders() {
  const token = Cookies.get('jwt_token')
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  }
}

async function parseErrorResponse(response) {
  let message = `Request failed with status ${response.status}`
  try {
    const body = await response.json()
    if (body.message) message = body.message
  } catch {
    // use default message
  }
  const error = new Error(message)
  error.status = response.status
  return error
}

export async function signIn(email, password) {
  const response = await fetch(AUTH_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })

  const body = await response.json()

  if (!response.ok) {
    const error = new Error(body.message || 'Invalid email or password')
    error.status = response.status
    throw error
  }

  return body.data.token
}

export async function fetchReferrals({ search = '', sort = 'desc' } = {}) {
  const params = new URLSearchParams()
  if (search.trim()) params.set('search', search.trim())
  if (sort) params.set('sort', sort)

  const query = params.toString()
  const url = query ? `${REFERRALS_URL}?${query}` : REFERRALS_URL

  const response = await fetch(url, { headers: getAuthHeaders() })

  if (!response.ok) {
    throw await parseErrorResponse(response)
  }

  const body = await response.json()
  return body.data
}

function extractReferralFromData(data, id) {
  if (!data) return null

  if (data.id != null && String(data.id) === String(id) && data.name) {
    return data
  }

  if (Array.isArray(data.referrals)) {
    return data.referrals.find((row) => String(row.id) === String(id)) ?? null
  }

  return null
}

export async function fetchReferralById(id) {
  const response = await fetch(`${REFERRALS_URL}?id=${encodeURIComponent(id)}`, {
    headers: getAuthHeaders(),
  })

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw await parseErrorResponse(response)
  }

  const body = await response.json()
  return extractReferralFromData(body.data, id)
}
