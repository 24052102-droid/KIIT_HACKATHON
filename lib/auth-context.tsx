"use client"

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react"

export interface User {
  name: string
  email: string
  avatar: string
  provider: "google" | "github"
  linkedInLinked: boolean
}

interface AuthContextValue {
  user: User | null
  isLoading: boolean
  signIn: (provider: "google" | "github") => Promise<void>
  signUp: (provider: "google" | "github", name?: string) => Promise<void>
  signOut: () => void
  toggleLinkedIn: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const STORAGE_KEY = "studentjobs-auth-user"

const MOCK_USERS: Record<"google" | "github", Omit<User, "linkedInLinked">> = {
  google: {
    name: "Alex Rivera",
    email: "alex.rivera@gmail.com",
    avatar: "",
    provider: "google",
  },
  github: {
    name: "Jordan Chen",
    email: "jordanchen@github.com",
    avatar: "",
    provider: "github",
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setUser(JSON.parse(stored))
      }
    } catch {
      // localStorage unavailable or corrupted
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [user, hydrated])

  const signIn = useCallback(async (provider: "google" | "github") => {
    setIsLoading(true)
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800))
    const mockData = MOCK_USERS[provider]
    setUser({ ...mockData, linkedInLinked: false })
    setIsLoading(false)
  }, [])

  const signUp = useCallback(
    async (provider: "google" | "github", name?: string) => {
      setIsLoading(true)
      await new Promise((r) => setTimeout(r, 800))
      const mockData = MOCK_USERS[provider]
      setUser({
        ...mockData,
        name: name || mockData.name,
        linkedInLinked: false,
      })
      setIsLoading(false)
    },
    []
  )

  const signOut = useCallback(() => {
    setUser(null)
  }, [])

  const toggleLinkedIn = useCallback(() => {
    setUser((prev) => {
      if (!prev) return prev
      return { ...prev, linkedInLinked: !prev.linkedInLinked }
    })
  }, [])

  return (
    <AuthContext.Provider
      value={{ user, isLoading, signIn, signUp, signOut, toggleLinkedIn }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
