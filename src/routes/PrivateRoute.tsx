import { Navigate } from "react-router-dom"
import { useApp } from "../context/AppContext"

export default function PrivateRoute({ children }: { children: JSX.Element }) {
  const { session, loading } = useApp()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Carregando...
      </div>
    )
  }

  if (!session) {
    return <Navigate to="/" replace />
  }

  return children
}
