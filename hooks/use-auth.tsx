"use client"

import { useState, useEffect, createContext, useContext, type ReactNode } from "react"
import { useRouter } from "next/navigation"

interface AuthUser {
  id: number
  username: string
  email: string
  role: "admin" | "editor" | "user"
}

interface AuthContextType {
  user: AuthUser | null
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [mounted, setMounted] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const token = localStorage.getItem("admin_token")
    if (token) {
      validateTokenWithServer(token)
    } else {
      setIsLoading(false)
    }
  }, [mounted])

  const validateTokenWithServer = async (token: string) => {
    try {
      const response = await fetch("/api/admin/auth/validate", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      } else {
        if (mounted) {
          localStorage.removeItem("admin_token")
        }
      }
    } catch (error) {
      console.log("[v0] Auth validation error:", error)
      if (mounted) {
        localStorage.removeItem("admin_token")
      }
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      })

      const data = await response.json()

      if (response.ok) {
        if (mounted) {
          localStorage.setItem("admin_token", data.token)
        }
        setUser(data.user)
        return true
      }
      return false
    } catch (error) {
      console.log("[v0] Login error:", error)
      return false
    }
  }

  const logout = () => {
    if (mounted) {
      localStorage.removeItem("admin_token")
    }
    setUser(null)
    router.push("/admin")
  }

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
