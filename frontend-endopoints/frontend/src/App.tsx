import { useCallback, useEffect, useState, type FormEvent } from 'react'
import './App.css'

interface UserSummary {
  id: number
  name: string
}

interface UserDetail extends UserSummary {
  email: string
  age?: number
  edad?: number
  country?: string
  pais?: string
  roles: string[]
}

interface LoginResponse {
  access_token: string
}

interface CreateUserResponse extends UserDetail {
  message?: string
}

interface UserForm {
  name: string
  age: string
  email: string
  password: string
  country_id: string
}

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(
  /\/$/,
  '',
)

async function apiFetch(
  path: string,
  token: string | null,
  options: RequestInit = {},
  onUnauthorized?: () => void,
): Promise<Response | null> {
  const headers = new Headers(options.headers)
  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(`${API_URL}${path}`, { ...options, headers })
  if (response.status === 401) {
    onUnauthorized?.()
    return null
  }
  return response
}

async function getResponseMessage(response: Response): Promise<string> {
  const payload: unknown = await response.json().catch(() => null)

  if (payload && typeof payload === 'object' && 'detail' in payload) {
    const detail = payload.detail
    if (typeof detail === 'string') return detail
    if (Array.isArray(detail)) {
      return detail
        .map((item) =>
          item && typeof item === 'object' && 'msg' in item
            ? String(item.msg)
            : String(item),
        )
        .join(', ')
    }
  }

  return `Error ${response.status}: ${response.statusText}`
}

function App() {
  const [users, setUsers] = useState<UserSummary[]>([])
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [detail, setDetail] = useState<UserDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [detailLoading, setDetailLoading] = useState(false)
  const [error, setError] = useState('')
  const [detailError, setDetailError] = useState('')
  const [searchText, setSearchText] = useState('')
  const [activeSearch, setActiveSearch] = useState<string | null>(null)
  const [onlyAdults, setOnlyAdults] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)
  const [actionMessage, setActionMessage] = useState('')
  const [actionError, setActionError] = useState('')
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem('token'),
  )
  const [authenticationRequired, setAuthenticationRequired] = useState(false)
  const [loginMessage, setLoginMessage] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [form, setForm] = useState<UserForm>({
    name: '',
    age: '',
    email: '',
    password: '',
    country_id: '1',
  })

  const onUnauthorized = useCallback(() => {
    localStorage.removeItem('token')
    setToken(null)
    setAuthenticationRequired(true)
    setLoginMessage('Tu sesión venció')
  }, [])

  function handleLogout() {
    localStorage.removeItem('token')
    setToken(null)
    setAuthenticationRequired(true)
    setLoginMessage('')
  }

  useEffect(() => {
    const controller = new AbortController()
    const searchPath =
      activeSearch !== null
        ? `/user/search/${encodeURIComponent(activeSearch)}`
        : onlyAdults
          ? '/user_mayores'
          : '/user'

    async function loadUsers() {
      setLoading(true)
      setError('')

      try {
        const response = await apiFetch(searchPath, token, {
          signal: controller.signal,
        }, onUnauthorized)
        if (!response) return
        if (!response.ok) {
          setError(await getResponseMessage(response))
          setUsers([])
          return
        }

        const result: UserSummary[] = await response.json()
        setUsers(result)
        setSelectedId((currentId) =>
          currentId !== null && result.some((user) => user.id === currentId)
            ? currentId
            : (result[0]?.id ?? null),
        )
      } catch (requestError) {
        if (requestError instanceof Error && requestError.name === 'AbortError') {
          return
        }
        setError('No se pudo conectar con la API.')
        setUsers([])
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void loadUsers()
    return () => controller.abort()
  }, [activeSearch, onlyAdults, onUnauthorized, refreshKey, token])

  useEffect(() => {
    if (selectedId === null) {
      setDetail(null)
      setDetailError('')
      return
    }

    const controller = new AbortController()

    async function loadDetail() {
      setDetailLoading(true)
      setDetailError('')

      try {
        const response = await apiFetch(`/user/${selectedId}`, token, {
          signal: controller.signal,
        }, onUnauthorized)
        if (!response) return
        if (!response.ok) {
          setDetail(null)
          setDetailError(await getResponseMessage(response))
          return
        }

        setDetail(await response.json())
      } catch (requestError) {
        if (requestError instanceof Error && requestError.name === 'AbortError') {
          return
        }
        setDetailError('No se pudo cargar el detalle del usuario.')
      } finally {
        if (!controller.signal.aborted) setDetailLoading(false)
      }
    }

    void loadDetail()
    return () => controller.abort()
  }, [onUnauthorized, selectedId, token])

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoginLoading(true)
    setLoginMessage('')

    const formData = new FormData(event.currentTarget)
    try {
      const response = await apiFetch('/login', null, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.get('email'),
          password: formData.get('password'),
        }),
      }, onUnauthorized)
      if (!response) return
      if (!response.ok) {
        setLoginMessage(await getResponseMessage(response))
        return
      }

      const result: LoginResponse = await response.json()
      localStorage.setItem('token', result.access_token)
      setToken(result.access_token)
      setAuthenticationRequired(false)
      setLoginMessage('')
      setRefreshKey((key) => key + 1)
    } catch {
      setLoginMessage('No se pudo conectar con la API.')
    } finally {
      setLoginLoading(false)
    }
  }

  async function handleCreateUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setActionMessage('')
    setActionError('')

    try {
      const response = await apiFetch('/user', token, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          age: Number(form.age),
          email: form.email,
          password: form.password,
          country_id: Number(form.country_id),
        }),
      }, onUnauthorized)
      if (!response) return
      if (!response.ok) {
        setActionError(await getResponseMessage(response))
        return
      }

      const result: CreateUserResponse = await response.json()
      setActionMessage(
        result.message || `Usuario creado: ${result.name} (ID ${result.id}).`,
      )
      setForm({
        name: '',
        age: '',
        email: '',
        password: '',
        country_id: '1',
      })
      setSearchText('')
      setActiveSearch(null)
      setOnlyAdults(false)
      setSelectedId(result.id)
      setRefreshKey((key) => key + 1)
    } catch {
      setActionError('No se pudo conectar con la API.')
    }
  }

  async function handleDelete(user: UserSummary) {
    if (!window.confirm(`¿Querés borrar a ${user.name}?`)) return

    setActionMessage('')
    setActionError('')
    try {
      const response = await apiFetch(`/user/${user.id}`, token, {
        method: 'DELETE',
      }, onUnauthorized)
      if (!response) return
      if (!response.ok) {
        setActionError(await getResponseMessage(response))
        return
      }

      setUsers((currentUsers) =>
        currentUsers.filter((currentUser) => currentUser.id !== user.id),
      )
      if (selectedId === user.id) setSelectedId(null)
      setActionMessage(`${user.name} fue eliminado.`)
    } catch {
      setActionError('No se pudo conectar con la API.')
    }
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = searchText.trim()
    setOnlyAdults(false)
    setActiveSearch(value || null)
  }

  function clearSearch() {
    setSearchText('')
    setActiveSearch(null)
    setOnlyAdults(false)
    setError('')
  }

  function toggleAdults() {
    setActiveSearch(null)
    setSearchText('')
    setOnlyAdults((current) => !current)
  }

  if (authenticationRequired) {
    return (
      <main className="login-page">
        <form className="panel login-panel" onSubmit={handleLogin}>
          <h1>Iniciar sesión</h1>
          <p className="error-message" role="alert">{loginMessage}</p>
          <label>
            Email
            <input name="email" type="email" required />
          </label>
          <label>
            Contraseña
            <input name="password" type="password" required />
          </label>
          <button type="submit" disabled={loginLoading}>
            {loginLoading ? 'Ingresando...' : 'Entrar'}
          </button>
        </form>
      </main>
    )
  }

  const rolesText = detail?.roles.map((role) => role.toUpperCase()).join(', ')
  const userAge = detail?.age ?? detail?.edad
  const userCountry = detail?.country ?? detail?.pais

  return (
    <main className="app-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Práctica de React + API</p>
          <h1>Usuarios</h1>
          <p>Explorá, buscá y administrá usuarios desde la API.</p>
        </div>
        {token && (
          <button
            className="button button-secondary"
            type="button"
            onClick={handleLogout}
          >
            Cerrar sesión
          </button>
        )}
      </header>

      {detail && (
        <section className="welcome-banner" aria-live="polite">
          Hola, {detail.name}{rolesText ? ` (${rolesText})` : ''}
        </section>
      )}

      <div className="content-grid">
        <section className="panel user-panel">
          <div className="section-heading">
            <div>
              <h2>Lista de usuarios</h2>
              <p>Seleccioná un nombre para ver su detalle.</p>
            </div>
            <button className="button button-secondary" type="button" onClick={toggleAdults}>
              {onlyAdults ? 'Ver todos' : 'Solo mayores'}
            </button>
          </div>

          <form className="search-form" onSubmit={handleSearch}>
            <label className="visually-hidden" htmlFor="user-search">Buscar por nombre</label>
            <input
              id="user-search"
              type="search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Buscar por nombre (ej: ma)"
            />
            <button className="button" type="submit">Buscar</button>
            <button className="button button-secondary" type="button" onClick={clearSearch}>
              Limpiar
            </button>
          </form>

          {loading && <p className="status-message">Cargando...</p>}
          {!loading && error && <p className="error-message" role="alert">{error}</p>}
          {!loading && !error && users.length === 0 && (
            <p className="status-message">No se encontraron usuarios.</p>
          )}
          {!loading && !error && users.length > 0 && (
            <>
              <p className="result-count">{users.length} usuario(s)</p>
              <ul className="user-list">
                {users.map((user) => (
                  <li key={user.id} className={selectedId === user.id ? 'selected' : ''}>
                    <button
                      className="user-name"
                      type="button"
                      onClick={() => setSelectedId(user.id)}
                    >
                      {user.name}
                    </button>
                    <button
                      className="delete-button"
                      type="button"
                      onClick={() => void handleDelete(user)}
                      aria-label={`Borrar a ${user.name}`}
                    >
                      Borrar
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section className="panel detail-panel">
          <h2>Detalle del usuario</h2>
          {detailLoading && <p className="status-message">Cargando...</p>}
          {!detailLoading && detailError && (
            <p className="error-message" role="alert">{detailError}</p>
          )}
          {!detailLoading && !detailError && detail && (
            <dl className="detail-list">
              <div><dt>Nombre</dt><dd>{detail.name}</dd></div>
              <div><dt>Email</dt><dd>{detail.email}</dd></div>
              <div><dt>Edad</dt><dd>{userAge ?? 'No informado'}</dd></div>
              <div><dt>País</dt><dd>{userCountry ?? 'No informado'}</dd></div>
              <div><dt>Roles</dt><dd>{rolesText || 'Sin roles'}</dd></div>
            </dl>
          )}
          {!detailLoading && !detail && !detailError && (
            <p className="status-message">Elegí un usuario de la lista.</p>
          )}
        </section>

        <section className="panel create-panel">
          <h2>Alta de usuario</h2>
          <form className="create-form" onSubmit={(event) => void handleCreateUser(event)}>
            <label>
              Nombre
              <input
                type="text"
                required
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
              />
            </label>
            <label>
              Edad
              <input
                type="number"
                min="0"
                required
                value={form.age}
                onChange={(event) => setForm({ ...form, age: event.target.value })}
              />
            </label>
            <label>
              Email
              <input
                type="email"
                required
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
              />
            </label>
            <label>
              Contraseña
              <input
                type="password"
                minLength={4}
                required
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
              />
            </label>
            <label>
              País
              <select
                value={form.country_id}
                onChange={(event) => setForm({ ...form, country_id: event.target.value })}
              >
                <option value="1">Argentina</option>
                <option value="2">Brasil</option>
              </select>
            </label>
            <button className="button" type="submit">Crear usuario</button>
          </form>
          {actionMessage && <p className="success-message" role="status">{actionMessage}</p>}
          {actionError && <p className="error-message" role="alert">{actionError}</p>}
        </section>
      </div>
      <footer>
        {activeSearch !== null
          ? `Resultados para “${activeSearch}”`
          : onlyAdults
            ? 'Mostrando solo mayores de edad'
            : 'Mostrando todos los usuarios'}
      </footer>
    </main>
  )
}

export default App
