import { useEffect, useState } from 'react'

interface User {
  id: number
  name: string
}
// GET /user/{id} trae email, edad, país y roles.
interface UserDetail extends User {
  email: string
  age: number
  country: { id: number; name: string } | null
  roles: { id: number; name: string }[]
}

export function UserList({ token }: { token: string }) {
  const [users, setUsers] = useState<User[]>([])
  const [me, setMe] = useState<User | null>(null)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [detail, setDetail] = useState<UserDetail | null>(null)

  // Lista de usuarios
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/user`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => response.json())
      .then(setUsers)
  }, [token])

  // Quién soy: GET /user/me/id → GET /user/{id}
  useEffect(() => {
    let ignore = false
    const headers = { Authorization: `Bearer ${token}` }
    const api = import.meta.env.VITE_API_URL

    fetch(`${api}/user/me/id`, { headers })
      .then((response) => {
        return response.json()
      })
      .then(({ id }) => fetch(`${api}/user/${id}`, { headers }))
      .then((response) => response.json())
      .then((data) => {
        if (!ignore) setMe(data)
      })
      .catch(() => {})

    return () => {
      ignore = true
    }
  }, [token])

  // Detalle: cada vez que cambia el id elegido, se pide de nuevo.
  useEffect(() => {
    if (selectedId === null) return
    let ignore = false
    setDetail(null)

    fetch(`${import.meta.env.VITE_API_URL}/user/${selectedId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => response.json())
      .then((data) => {
        if (!ignore) setDetail(data)
      })

    return () => {
      ignore = true
    }
  }, [selectedId, token])

  return (
    <>
      <h1>Hola, {me?.name}</h1>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <button type="button" onClick={() => setSelectedId(user.id)}>
              {user.name}
            </button>
          </li>
        ))}
      </ul>

      {selectedId !== null && (
        <section>
          <h2>Detalle</h2>
          {detail && (
            <ul>
              <li>Nombre: {detail.name}</li>
              <li>Email: {detail.email}</li>
              <li>Edad: {detail.age}</li>
              <li>País: {detail.country?.name ?? 'Sin país'}</li>
              <li>Roles: {detail.roles.map((r) => r.name).join(', ') || 'ninguno'}</li>
            </ul>
          )}
        </section>
      )}
    </>
  )
}
