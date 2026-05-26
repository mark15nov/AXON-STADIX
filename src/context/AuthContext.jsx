import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const DEMO_USERS = {
  'admin@stadix.com': {
    email: 'admin@stadix.com',
    name: 'María Esquivel',
    role: 'admin',
    title: 'Property Manager'
  },
  's.petrov@volna.ru': {
    email: 's.petrov@volna.ru',
    name: 'Sasha Petrov',
    role: 'guest',
    residence: 'Luxe Loft',
    reservationId: 'R-2026-0412'
  },
  'p.hoffmann@altamont.de': {
    email: 'p.hoffmann@altamont.de',
    name: 'Familia Hoffmann',
    role: 'guest',
    residence: 'Main Villa',
    reservationId: 'R-2026-0411'
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = sessionStorage.getItem('stadix.user')
      return raw ? JSON.parse(raw) : null
    } catch { return null }
  })

  useEffect(() => {
    if (user) sessionStorage.setItem('stadix.user', JSON.stringify(user))
    else sessionStorage.removeItem('stadix.user')
  }, [user])

  const login = (email) => {
    const u = DEMO_USERS[email.toLowerCase()]
    if (u) {
      setUser(u)
      return u
    }
    return null
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout, demoUsers: DEMO_USERS }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
