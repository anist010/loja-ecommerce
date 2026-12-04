import { Outlet } from 'react-router-dom'
import Menu from './Menu'

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
      <Menu />

      <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 p-4 text-center text-sm text-slate-500">
        Loja — Plataforma de E-commerce e Gestão de Pedidos
      </footer>
    </div>
  )
}

export default Layout
