import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { atualizarStatusPedido, listarTodosPedidos } from '../../api/pedidos'
import PedidoCard from '../../components/PedidoCard'
import { STATUS } from '../../components/StatusBadge'
import Carregando from '../../components/Carregando'
import Alerta from '../../components/Alerta'
import { classeInput } from '../../components/Campo'

function AdminPedidos() {
  const queryClient = useQueryClient()
  const [filtro, setFiltro] = useState('')
  const [mensagem, setMensagem] = useState(null)

  const { data, isLoading, isError, error } = useQuery({ queryKey: ['pedidos', 'todos'], queryFn: listarTodosPedidos })

  const atualizar = useMutation({
    mutationFn: atualizarStatusPedido,
    onSuccess: (_d, { id_pedido, status }) => {
      setMensagem({ tipo: 'sucesso', texto: `Pedido #${id_pedido} alterado para "${status}".` })
      queryClient.invalidateQueries({ queryKey: ['pedidos'] })
    },
    onError: (erro) => setMensagem({ tipo: 'erro', texto: erro.message }),
  })

  const exibidos = (data ?? []).filter((p) => !filtro || p.status === filtro)

  return (
    <section className="mx-auto max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Todos os pedidos</h1>
        <select aria-label="Filtrar por status" value={filtro} onChange={(e) => setFiltro(e.target.value)} className={`${classeInput} w-48 capitalize`}>
          <option value="">Todos os status</option>
          {STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="mt-4 space-y-4">
        {mensagem && <Alerta tipo={mensagem.tipo}>{mensagem.texto}</Alerta>}
        {isLoading && <Carregando texto="Carregando pedidos..." />}
        {isError && <Alerta tipo="erro">{error.message}</Alerta>}
        {data && exibidos.length === 0 && <Alerta>Nenhum pedido encontrado.</Alerta>}

        {exibidos.map((pedido) => (
          <PedidoCard key={pedido.id_pedido} pedido={pedido} mostrarCliente>
            <select
              aria-label={`Status do pedido ${pedido.id_pedido}`}
              value={pedido.status}
              disabled={atualizar.isPending}
              onChange={(e) => atualizar.mutate({ id_pedido: pedido.id_pedido, status: e.target.value })}
              className={`${classeInput} w-40 capitalize`}
            >
              {STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </PedidoCard>
        ))}
      </div>
    </section>
  )
}

export default AdminPedidos
