import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { HeartPulse, ArrowRight } from "lucide-react"
import { supabase } from "../services/supabaseClient"

export default function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [magicLoading, setMagicLoading] = useState(false)
  const [magicMessage, setMagicMessage] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) return alert("Preencha email e senha")

    try {
      setLoading(true)

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error

      navigate("/home")
    } catch (err: any) {
      alert(err.message || "Erro ao autenticar")
    } finally {
      setLoading(false)
    }
  }

  const handleSendMagic = async () => {
    if (!email) return alert("Preencha o e-mail")

    try {
      setMagicLoading(true)
      setMagicMessage(null)

      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: window.location.origin + "/home",
        },
      })

      if (error) throw error

      setMagicMessage("Link enviado! Verifique seu e-mail.")
    } catch (err: any) {
      alert(err.message || "Erro ao enviar link")
    } finally {
      setMagicLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-light to-blue-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-brand p-8 text-center text-white">
          <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <HeartPulse size={32} />
          </div>
          <h1 className="text-2xl font-bold">Mais Vida</h1>
          <p className="text-white/80">Agendamentos Clínicos</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 border rounded-lg"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Senha"
              className="w-full px-4 py-2 border rounded-lg"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand text-white py-3 rounded-lg flex justify-center gap-2"
            >
              {loading ? "Entrando..." : "Entrar"}
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={handleSendMagic}
              disabled={magicLoading}
              className="w-full border py-3 rounded-lg text-brand"
            >
              {magicLoading ? "Enviando..." : "Enviar link por e-mail"}
            </button>

            {magicMessage && (
              <p className="text-sm text-green-600 text-center">
                {magicMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}