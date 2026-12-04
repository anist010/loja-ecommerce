import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { criarPedido } from '../api/pedidos'
import { useAuth } from '../context/AuthContext'
import { useCarrinho } from '../context/CarrinhoContext'
import { moeda } from '../lib/formatar'
import Alerta from '../components/Alerta'
import { classeBotao, classeInput } from '../components/Campo'

function Carrinho() {
  const { usuario } = useAuth()
  const { itens, alterarQuantidade, remover, limpar, total } = useCarrinho()
  const queryClient = useQueryClient()
  const [pedidoCriado, setPedidoCriado] = useState(null)

  const finalizar = useMutation({
    mutationFn: criarPedido,
    onSuccess: (idPedido) => {
      setPedidoCriado(idPedido)
      limpar()
      queryClient.invalidateQueries({ queryKey: ['pedidos'] })
      queryClient.invalidateQueries({ queryKey: ['produtos'] })
    },
  })

  return (
    <section className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold">Carrinho</h1>

      <div className="mt-4 space-y-3">
        {pedidoCriado && (
          <Alerta tipo="sucesso">
            Pedido #{pedidoCriado} realizado com sucesso!{' '}
            <Link to="/meus-pedidos" className="font-medium underline">Ver meus pedidos</Link>
          </Alerta>
        )}
        {finalizar.isError && <Alerta tipo="erro">{finalizar.error.message}</Alerta>}
      </div>

      {itens.length === 0 ? (
        <div className="mt-4">
          <Alerta>
            Seu carrinho está vazio. <Link to="/" className="font-medium text-indigo-600 underline">Ver produtos</Link>
          </Alerta>
        </div>
      ) : (
        <>
          <ul className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {itens.map((item) => (
              <li key={item.id_produto} className="flex flex-wrap items-center gap-4 p-4">
                <div className="min-w-40 flex-1">
                  <p className="font-medium">{item.nome}</p>
                  <p className="text-sm text-slate-500">{moeda(item.preco)} cada</p>
                </div>
                <input
                  type="number"
                  min="1"
                  max={item.estoque}
                  aria-label={`Quantidade de ${item.nome}`}
                  value={item.quantidade}
                  onChange={(e) => alterarQuantidade(item.id_produto, Number(e.target.value))}
                  className={`${classeInput} w-20`}
                />
                <p className="w-28 text-right font-semibold">{moeda(item.preco * item.quantidade)}</p>
                <button onClick={() => remover(item.id_produto)} className="text-sm text-red-600 hover:underline">
                  Remover
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xl font-bold">Total: {moeda(total)}</p>
            {usuario ? (
              <button onClick={() => finalizar.mutate(itens)} disabled={finalizar.isPending} className={classeBotao}>
                {finalizar.isPending ? 'Enviando pedido...' : 'Finalizar pedido'}
              </button>
            ) : (
              <Link to="/login" state={{ de: '/carrinho' }} className={classeBotao}>
                Entre para finalizar
              </Link>
            )}
          </div>
          <p className="mt-2 text-xs text-slate-500">O valor final é confirmado pelo servidor no momento do pedido.</p>
        </>
      )}
    </section>
  )
}

export default Carrinho
