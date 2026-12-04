import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import RotaProtegida from './components/RotaProtegida'
import Catalogo from './pages/Catalogo'
import Carrinho from './pages/Carrinho'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import MeusPedidos from './pages/MeusPedidos'
import AdminCategorias from './pages/admin/AdminCategorias'
import AdminProdutos from './pages/admin/AdminProdutos'
import AdminPedidos from './pages/admin/AdminPedidos'
import NaoEncontrada from './pages/NaoEncontrada'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* públicas */}
        <Route path="/" element={<Catalogo />} />
        <Route path="/carrinho" element={<Carrinho />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />

        {/* usuário logado */}
        <Route path="/meus-pedidos" element={<RotaProtegida><MeusPedidos /></RotaProtegida>} />

        {/* somente admin */}
        <Route path="/admin/categorias" element={<RotaProtegida somenteAdmin><AdminCategorias /></RotaProtegida>} />
        <Route path="/admin/produtos" element={<RotaProtegida somenteAdmin><AdminProdutos /></RotaProtegida>} />
        <Route path="/admin/pedidos" element={<RotaProtegida somenteAdmin><AdminPedidos /></RotaProtegida>} />

        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App
