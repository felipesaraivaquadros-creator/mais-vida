import { Navigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { ReactNode } from 'react'

type AdminRouteProps = {
  children: ReactNode
}

export function AdminRoute({ children }: AdminRouteProps) {
  const { session, profile, loading } = useAppContext()

  if (loading) {
    return (
      <div style={{ padding: '1rem', textAlign: 'center' }}>
        Carregando...
      </div>
    )
  }

  if (!session) {
    return <Navigate to="/login" replace />
  }

  if (!profile) {
    return (
      <div style={{ padding: '1rem', textAlign: 'center' }}>
        Carregando perfil...
      </div>
    )
  }

  if (profile.role !== 'admin') {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}
