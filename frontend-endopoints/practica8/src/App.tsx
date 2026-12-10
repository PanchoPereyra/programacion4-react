import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { UserList } from './UserList'

export default function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  // La sesión sobrevive al F5: el token se lee de localStorage.
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'))

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault() // sin esto, el navegador recarga la página
    setError(null)

    let response: Response
    try {
      response = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
    } catch {
      setError('No se pudo conectar con la API')
      return
    }

    const data = await response.json()
    // fetch no falla con un 401: hay que mirar response.ok.
    if (!response.ok) {
      setError(typeof data.detail === 'string' ? data.detail : 'Error al ingresar')
      return
    }
    localStorage.setItem('token', data.token)
    setToken(data.token)
  }

  function logout() {
    localStorage.removeItem('token')
    setToken(null)
  }

  // UserList llama a esta función cuando cualquier pedido responde 401.
  function handleUnauthorized() {
    logout()
    setError('Tu sesión venció')
  }

  if (token) {
    return (
      <>
        <button onClick={logout}>Salir</button>
        <UserList token={token} onUnauthorized={handleUnauthorized} />
      </>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Ingresar</h1>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Ingresar</button>
      {error && <p>{error}</p>}
    </form>
  )
}
