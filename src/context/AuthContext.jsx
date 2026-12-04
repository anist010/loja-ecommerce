import { createContext, useContext, useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import { buscarPerfil } from '../api/perfis'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [sessao, setSessao] = useState(null)
  const [carregandoSessao, setCarregandoSessao] = useState(true)

  useEffect(() => {
    // dispara na abertura (sessão salva), no login e no logout
    const { data } = supabase.auth.onAuthStateChange((_evento, novaSessao) => {
      setSessao(novaSessao)
      setCarregandoSessao(false)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  const userId = sessao?.user.id
  const perfilQuery = useQuery({
    queryKey: ['perfil', userId],
    queryFn: () => buscarPerfil(userId),
    enabled: Boolean(userId),
  })

  const valor = {
    usuario: sessao?.user ?? null,
    perfil: perfilQuery.data ?? null,
    isAdmin: perfilQuery.data?.perfil === 'admin',
    carregando: carregandoSessao || (Boolean(userId) && perfilQuery.isLoading),
  }

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
