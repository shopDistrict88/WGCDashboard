import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export interface User {
  id: string
  email: string
  name: string
}

export interface AuthContextType {
  user: User | null
  token: string | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, name: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Initialize auth on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('wcg_auth_token')
    const savedUser = localStorage.getItem('wcg_user')
    
    if (savedToken && savedUser) {
      setToken(savedToken)
      setUser(JSON.parse(savedUser))
    }
    
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Mock authentication
    const users = JSON.parse(localStorage.getItem('wcg_users') || '[]')
    const foundUser = users.find((u: any) => u.email === email)
    
    if (!foundUser || foundUser.password !== password) {
      throw new Error('Invalid email or password')
    }

    const mockToken = `token_${Math.random().toString(36).substr(2, 9)}`
    const userData: User = {
      id: foundUser.id,
      email: foundUser.email,
      name: foundUser.name,
    }

    setToken(mockToken)
    setUser(userData)
    localStorage.setItem('wcg_auth_token', mockToken)
    localStorage.setItem('wcg_user', JSON.stringify(userData))
  }

  const signup = async (email: string, name: string, password: string) => {
    // Mock signup
    const users = JSON.parse(localStorage.getItem('wcg_users') || '[]')
    
    if (users.some((u: any) => u.email === email)) {
      throw new Error('Email already registered')
    }

    const newUser = {
      id: `user_${Math.random().toString(36).substr(2, 9)}`,
      email,
      name,
      password, // In real app, would hash this
    }

    users.push(newUser)
    localStorage.setItem('wcg_users', JSON.stringify(users))

    // Auto-login after signup
    const mockToken = `token_${Math.random().toString(36).substr(2, 9)}`
    const userData: User = {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
    }

    setToken(mockToken)
    setUser(userData)
    localStorage.setItem('wcg_auth_token', mockToken)
    localStorage.setItem('wcg_user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('wcg_auth_token')
    localStorage.removeItem('wcg_user')
  }

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
