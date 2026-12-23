import { createContext, useContext, useEffect, useState } from 'react'
import { demoAdmin, demoMember } from '../data/users'

const AuthContext = createContext(null)
const STORAGE_KEY = 'predicta.user'

// Mock auth, kept in localStorage so a page refresh keeps you logged in.
// Later: POST /api/auth/login -> store the JWT here and load the user + role from GET /api/me.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem(STORAGE_KEY)))

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  }, [user])

  // Any identifier starting with "admin" logs in as the admin, anything else as the demo member.
  const login = (identifier) => setUser(identifier.startsWith('admin') ? demoAdmin : demoMember)
  const logout = () => setUser(null)
  const updateUser = (changes) => setUser((u) => ({ ...u, ...changes }))

  return (
    <AuthContext.Provider value={{ user, isAdmin: user?.role === 'admin', login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
