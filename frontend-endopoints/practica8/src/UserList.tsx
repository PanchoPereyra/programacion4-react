import { useEffect, useState } from 'react'
import type { SubmitEvent } from 'react'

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

// No hay endpoint de países: las opciones se escriben a mano.
const COUNTRIES = [
  { id: 1, name: 'Argentina' },
  { id: 2, name: 'Brasil' },
]

type Mode = 'all' | 'adults' | 'search'

interface Props {
  token: string
  onUnauthorized: () => void // avisa a App que hay que cerrar sesión
}

export function UserList({ token, onUnauthorized }: Props) {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [me, setMe] = useState<UserDetail | null>(null)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [detail, setDetail] = useState<UserDetail | null>(null)
  const [detailError, setDetailError] = useState<string | null>(null)
  const [mode, setMode] = useState<Mode>('all')
  const [searchText, setSearchText] = useState('')
  const [search, setSearch] = useState('')
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [countryId, setCountryId] = useState('1')
  const [createError, setCreateError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0) // subirlo = volver a pedir la lista
  const [deleteError, setDeleteError] = useState<string | null>(null)

  // Lista de usuarios
  useEffect(() => {
    let ignore = false // descarta respuestas que llegan tarde
    setLoading(true)
    setError(null)

    let path = '/user'
    if (mode === 'search') path = `/user/search/${encodeURIComponent(search)}`
    if (mode === 'adults') path = '/user_mayores'

    fetch(`${import.meta.env.VITE_API_URL}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (response) => {
        const data = await response.json()
        if (ignore) return
        if (response.status === 401) {
          onUnauthorized()
          return
        }
        if (!response.ok) {
          setError(data.detail) // un 401, 403 o 404 trae un objeto, no una lista
          return
        }
        setUsers(data)
      })
      .catch(() => {
        if (!ignore) setError('No se pudo conectar con la API')
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [token, mode, search, reloadKey])

  // Quién soy: GET /user/me/id → GET /user/{id}
  useEffect(() => {
    let ignore = false
    const headers = { Authorization: `Bearer ${token}` }
    const api = import.meta.env.VITE_API_URL

    fetch(`${api}/user/me/id`, { headers })
      .then((response) => {
        if (response.status === 401) {
          onUnauthorized()
          throw new Error('Sesión vencida')
        }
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
    setDetailError(null)

    fetch(`${import.meta.env.VITE_API_URL}/user/${selectedId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (response) => {
        const data = await response.json()
        if (ignore) return
        if (response.status === 401) {
          onUnauthorized()
          return
        }
        if (!response.ok) {
          setDetailError(data.detail)
          return
        }
        setDetail(data)
      })
      .catch(() => {
        if (!ignore) setDetailError('No se pudo conectar con la API')
      })

    return () => {
      ignore = true
    }
  }, [selectedId, token])

  function handleSearch(event: SubmitEvent) {
    event.preventDefault()
    const text = searchText.trim()
    if (!text) return
    setSearch(text)
    setMode('search')
  }

  function clearSearch() {
    setSearchText('')
    setSearch('')
    setMode('all')
  }

  async function handleCreate(event: SubmitEvent) {
    event.preventDefault()
    setCreateError(null)

    const response = await fetch(`${import.meta.env.VITE_API_URL}/user`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name,
        age: Number(age), // el input entrega texto
        email,
        password,
        country_id: Number(countryId),
      }),
    })
    const data = await response.json()

    if (response.status === 401) {
      onUnauthorized()
      return
    }
    if (!response.ok) {
      // Con sfer: "Missing permission: write_users". En un 422, detail es una lista.
      setCreateError(typeof data.detail === 'string' ? data.detail : 'Datos inválidos')
      return
    }
    setName('')
    setAge('')
    setEmail('')
    setPassword('')
    setReloadKey((k) => k + 1) // vuelve a pedir la lista, sin recargar la página
  }

  async function handleDelete(user: User) {
    if (!window.confirm(`¿Borrar a ${user.name}?`)) return
    setDeleteError(null)

    const response = await fetch(`${import.meta.env.VITE_API_URL}/user/${user.id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    const data = await response.json()

    if (response.status === 401) {
      onUnauthorized()
      return
    }
    if (!response.ok) {
      setDeleteError(data.detail) // Con sfer: "Missing permission: delete_users"
      return
    }
    setUsers((current) => current.filter((u) => u.id !== user.id)) // sin volver a pedir
    if (selectedId === user.id) {
      setSelectedId(null)
      setDetail(null)
    }
  }

  return (
    <>
      <h1>
        Hola, {me?.name} {me && `(${me.roles.map((r) => r.name).join(', ')})`}
      </h1>

      <form onSubmit={handleSearch}>
        <input
          placeholder="Buscar por nombre"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button type="submit">Buscar</button>
        <button type="button" onClick={clearSearch}>
          Limpiar
        </button>
      </form>

      <div>
        <button type="button" disabled={mode !== 'adults'} onClick={() => setMode('all')}>
          Todos
        </button>
        <button type="button" disabled={mode === 'adults'} onClick={() => setMode('adults')}>
          Solo mayores
        </button>
      </div>

      {loading && <p>Cargando...</p>}
      {error && <p>{error}</p>}
      {deleteError && <p>{deleteError}</p>}

      {!loading && !error && (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <button type="button" onClick={() => setSelectedId(user.id)}>
                {user.name}
              </button>
              {' '}
              <button type="button" onClick={() => handleDelete(user)}>
                Borrar
              </button>
            </li>
          ))}
          {users.length === 0 && <li>Sin resultados.</li>}
        </ul>
      )}

      {selectedId !== null && (
        <section>
          <h2>Detalle</h2>
          {detailError && <p>{detailError}</p>}
          {!detail && !detailError && <p>Cargando...</p>}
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

      <h2>Nuevo usuario</h2>
      <form onSubmit={handleCreate}>
        <input placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} required />
        <input
          type="number"
          min="0"
          placeholder="Edad"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          minLength={4}
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <select value={countryId} onChange={(e) => setCountryId(e.target.value)}>
          {COUNTRIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <button type="submit">Crear</button>
        {createError && <p>{createError}</p>}
      </form>
    </>
  )
}
