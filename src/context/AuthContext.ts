import { createContext } from 'react'
import type { Credentials, User } from '../types/auth'

// Contrato del contexto: qué datos y funciones comparte con toda la app.
export interface AuthContextValue {
  user: User | null
  isAuthenticated: boolean
  login: (credentials: Credentials) => Promise<void>
  logout: () => void
}

// Arranca en null: así detectamos si alguien lo usa fuera del Provider.
export const AuthContext = createContext<AuthContextValue | null>(null)
