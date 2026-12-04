import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { listarMeusPedidos } from '../api/pedidos'
import { useAuth } from '../context/AuthContext'
import PedidoCard from '../components/PedidoCard'
import Carregando from '../components/Carregando'
import Alerta from '../components/Alerta'

function MeusPedidos() {
  const { usuario } = useAuth()
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['pedidos', 'meus', usuario.id],
    queryFn: () => listarMeusPedidos(usuario.id),
  })

  return (
    <section className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold">Meus pedidos</h1>

      <div className="mt-4 space-y-4">
        {isLoading && <Carregando texto="Carregando pedidos..." />}
        {isError && <Alerta tipo="erro">Erro ao carregar pedidos: {error.message}</Alerta>}
        {data?.length === 0 && (
          <Alerta>
            Você ainda não fez pedidos. <Link to="/" className="font-medium text-indigo-600 underline">Ir ao catálogo</Link>
          </Alerta>
        )}
        {data?.map((pedido) => <PedidoCard key={pedido.id_pedido} pedido={pedido} />)}
      </div>
    </section>
  )
}

export default MeusPedidos
