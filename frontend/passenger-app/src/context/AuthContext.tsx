import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { User, AuthResponse } from '@cities-ride/shared'
import { mockApi } from '../services/mockApi'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (phone: string, otp: string) => Promise<void>
  logout: () => void
  sendOTP: (phone: string) => Promise<void>
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored token and restore session
    const token = localStorage.getItem('auth_token')
    if (token) {
      mockApi.getCurrentUser()
        .then(setUser)
        .catch(() => {
          localStorage.removeItem('auth_token')
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (phone: string, otp: string) => {
    const response: AuthResponse = await mockApi.login(phone, otp)
    localStorage.setItem('auth_token', response.token)
    localStorage.setItem('refresh_token', response.refresh_token)
    setUser(response.user)
  }

  const logout = () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('refresh_token')
    setUser(null)
  }

  const sendOTP = async (phone: string) => {
    await mockApi.sendOTP(phone)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        sendOTP,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

