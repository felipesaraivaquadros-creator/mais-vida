import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../services/supabase'
import { getMyProfile, Profile } from '../services/profile.service'

interface AppContextType {
  session: any
  profile: Profile | null
  loading: boolean
  logout: () => Promise<void>

  currentUser: Profile | null
  appointments: any[]
  doctors: any[]
  procedures: any[]
  plans: any[]

  addAppointment: (a: any) => void
  addDoctor: (d: any) => void
  removeDoctor: (id: string) => void
}

const AppContext = createContext<AppContextType | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<any>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  const [appointments, setAppointments] = useState<any[]>([])
  const [doctors, setDoctors] = useState<any[]>([])
  const [procedures, setProcedures] = useState<any[]>([])
  const [plans, setPlans] = useState<any[]>([])

  // 1️⃣ Load session
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      if (!data.session) {
        setProfile(null)
        setLoading(false)
      }
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session)

        if (!session) {
          setProfile(null)
          setLoading(false)
        }
      }
    )

    return () => listener.subscription.unsubscribe()
  }, [])

  // 2️⃣ Load profile AFTER session
  useEffect(() => {
    const loadProfile = async () => {
      if (!session?.user?.id) return

      setLoading(true)

      const { data, error } = await getMyProfile(session.user.id)

      if (!error) {
        setProfile(data)
      } else {
        console.error('Erro ao carregar profile:', error)
        setProfile(null)
      }

      setLoading(false)
    }

    loadProfile()
  }, [session])

  const logout = async () => {
    await supabase.auth.signOut()
    setSession(null)
    setProfile(null)
  }

  const addAppointment = (a: any) =>
    setAppointments(prev => [...prev, a])

  const addDoctor = (d: any) =>
    setDoctors(prev => [...prev, d])

  const removeDoctor = (id: string) =>
    setDoctors(prev => prev.filter(p => p.id !== id))

  return (
    <AppContext.Provider
      value={{
        session,
        profile,
        loading,
        logout,

        currentUser: profile,
        appointments,
        doctors,
        procedures,
        plans,

        addAppointment,
        addDoctor,
        removeDoctor,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useAppContext must be used inside AppProvider')
  }
  return ctx
}

export const useApp = useAppContext


