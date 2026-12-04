import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { useCarrinho } from '../context/CarrinhoContext'

function ItemMenu({ to, children }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `rounded-lg px-3 py-2 text-sm font-medium ${
          isActive ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'
        }`
      }
    >
      {children}
    </NavLink>
  )
}

function Menu() {
  const { usuario, perfil, isAdmin } = useAuth()
  const { quantidadeTotal } = useCarrinho()
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  async function sair() {
    await supabase.auth.signOut()
    queryClient.clear()
    navigate('/')
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 p-3 sm:px-6">
        <Link to="/" className="mr-4 text-xl font-bold text-indigo-600">
          Loja
        </Link>

        <ItemMenu to="/">Catálogo</ItemMenu>
        <ItemMenu to="/carrinho">Carrinho ({quantidadeTotal})</ItemMenu>
        {usuario && <ItemMenu to="/meus-pedidos">Meus pedidos</ItemMenu>}

        {isAdmin && (
          <>
            <span className="mx-1 hidden h-6 w-px bg-slate-200 sm:block" />
            <ItemMenu to="/admin/categorias">Categorias</ItemMenu>
            <ItemMenu to="/admin/produtos">Produtos</ItemMenu>
            <ItemMenu to="/admin/pedidos">Pedidos</ItemMenu>
          </>
        )}

        <div className="ml-auto flex items-center gap-3">
          {usuario ? (
            <>
              <span className="text-sm text-slate-600">
                {perfil?.nome}
                <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs">
                  {isAdmin ? 'Admin' : 'Usuário'}
                </span>
              </span>
              <button onClick={sair} className="text-sm font-medium text-red-600 hover:underline">
                Sair
              </button>
            </>
          ) : (
            <ItemMenu to="/login">Entrar</ItemMenu>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Menu
