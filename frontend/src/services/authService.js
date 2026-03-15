const API_URL = 'http://localhost:3000'

export async function login(email, password) {
const res = await fetch(`${API_URL}/api/usuarios/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })

  if (!res.ok) {
    throw new Error('Credenciales incorrectas')
  }

  return res.json() // { token, user }
}