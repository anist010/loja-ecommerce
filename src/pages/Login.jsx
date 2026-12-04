import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import Alerta from '../components/Alerta'
import Campo, { classeBotao, classeInput } from '../components/Campo'

function Login() {
  const { usuario } = useAuth()
  const location = useLocation()
  const [formulario, setFormulario] = useState({ email: '', senha: '' })
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  // após o login, o AuthContext recebe a sessão e este redirecionamento acontece
  if (usuario) return <Navigate to={location.state?.de ?? '/'} replace />

  function handleChange(event) {
    setFormulario({ ...formulario, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErro('')
    setEnviando(true)
    const { error } = await supabase.auth.signInWithPassword({
      email: formulario.email,
      password: formulario.senha,
    })
    setEnviando(false)
    if (error) setErro(error.message === 'Invalid login credentials' ? 'E-mail ou senha incorretos.' : error.message)
  }

  return (
    <section className="mx-auto max-w-sm">
      <h1 className="text-2xl font-bold">Entrar</h1>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4 rounded-xl border border-slate-200 bg-white p-6">
        {erro && <Alerta tipo="erro">{erro}</Alerta>}

        <Campo label="E-mail">
          <input type="email" name="email" required value={formulario.email} onChange={handleChange} className={classeInput} />
        </Campo>
        <Campo label="Senha">
          <input type="password" name="senha" required value={formulario.senha} onChange={handleChange} className={classeInput} />
        </Campo>

        <button type="submit" disabled={enviando} className={`${classeBotao} w-full`}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </button>

        <p className="text-center text-sm text-slate-500">
          Não tem conta? <Link to="/cadastro" className="font-medium text-indigo-600">Cadastre-se</Link>
        </p>
      </form>
    </section>
  )
}

export default Login
