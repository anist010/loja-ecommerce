import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import Alerta from '../components/Alerta'
import Campo, { classeBotao, classeInput } from '../components/Campo'

function Cadastro() {
  const { usuario } = useAuth()
  const [formulario, setFormulario] = useState({ nome: '', email: '', senha: '' })
  const [mensagem, setMensagem] = useState(null)
  const [enviando, setEnviando] = useState(false)

  if (usuario) return <Navigate to="/" replace />

  function handleChange(event) {
    setFormulario({ ...formulario, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setMensagem(null)
    setEnviando(true)
    // o nome vai nos metadados; o trigger do banco cria o registro em PERFIS como 'usuario'
    const { data, error } = await supabase.auth.signUp({
      email: formulario.email,
      password: formulario.senha,
      options: { data: { nome: formulario.nome } },
    })
    setEnviando(false)

    if (error) return setMensagem({ tipo: 'erro', texto: error.message })
    if (!data.session) {
      setMensagem({ tipo: 'sucesso', texto: 'Cadastro realizado! Confirme pelo link enviado ao seu e-mail e depois entre.' })
    }
  }

  return (
    <section className="mx-auto max-w-sm">
      <h1 className="text-2xl font-bold">Criar conta</h1>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4 rounded-xl border border-slate-200 bg-white p-6">
        {mensagem && <Alerta tipo={mensagem.tipo}>{mensagem.texto}</Alerta>}

        <Campo label="Nome">
          <input name="nome" required value={formulario.nome} onChange={handleChange} className={classeInput} />
        </Campo>
        <Campo label="E-mail">
          <input type="email" name="email" required value={formulario.email} onChange={handleChange} className={classeInput} />
        </Campo>
        <Campo label="Senha (mínimo 6 caracteres)">
          <input type="password" name="senha" required minLength={6} value={formulario.senha} onChange={handleChange} className={classeInput} />
        </Campo>

        <button type="submit" disabled={enviando} className={`${classeBotao} w-full`}>
          {enviando ? 'Cadastrando...' : 'Cadastrar'}
        </button>

        <p className="text-center text-sm text-slate-500">
          Já tem conta? <Link to="/login" className="font-medium text-indigo-600">Entrar</Link>
        </p>
      </form>
    </section>
  )
}

export default Cadastro
