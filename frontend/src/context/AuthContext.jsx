import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../api/client'
import { STARTING_POINTS } from '../data/users'

const AuthContext = createContext(null)

// Translates the API user into the shape the pages use. The API keeps points in hundredths (100000 = 1000 pct).
function toUser(data) {
  const balance = data.balance / 100
  return {
    id: data.id,
    name: data.name,
    username: data.username,
    email: data.email,
    role: data.role,
    status: data.status,
    visibility: data.visibility,
    bio: data.bio,
    balance,
    // Correct only while nobody owns shares. Later: the API sends points and profit, open positions included.
    points: balance,
    profit: balance - STARTING_POINTS,
    correct: data.correct_predictions,
    total: data.total_predictions,
    joinedAt: data.created_at,
  }
}

// The session lives in an HttpOnly cookie, so the API is the only one who knows who is logged in.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadUser = async () => setUser(toUser(await api.get('/me')))

  // Runs when the app loads, so a page refresh keeps you logged in.
  useEffect(() => {
    loadUser()
      .catch((err) => {
        // 401 only means that the visitor is a guest.
        if (err.status !== 401) console.error('GET /api/me:', err)
      })
      .finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    await api.post('/auth/login', { email, password })
    await loadUser()
  }

  // The API also starts the session, so a new account is already logged in.
  const register = async ({ name, username, email, password, confirm }) => {
    await api.post('/auth/register', { name, username, email, password, confirm })
    await loadUser()
  }

  const logout = async () => {
    try {
      await api.post('/auth/logout')
    } catch (err) {
      // 401: the session had already expired. Otherwise it is still active, so don't pretend that it ended.
      if (err.status !== 401) {
        window.alert(`Nu te-am putut deconecta. ${err.message}`)
        return
      }
    }
    setUser(null)
  }

  // Local only, until the API has PUT /api/me and trading.
  const updateUser = (changes) => setUser((u) => ({ ...u, ...changes }))

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin: user?.role === 'admin', login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
