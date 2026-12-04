import { dataHora, moeda } from '../lib/formatar'
import StatusBadge from './StatusBadge'

// children: área extra (ex.: o admin coloca aqui o seletor de status)
function PedidoCard({ pedido, mostrarCliente = false, children }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-semibold">Pedido #{pedido.id_pedido}</h3>
          <p className="text-sm text-slate-500">
            {dataHora(pedido.data_pedido)}
            {mostrarCliente && ` · ${pedido.perfis?.nome}`}
          </p>
        </div>
        <StatusBadge status={pedido.status} />
      </div>

      <ul className="mt-3 divide-y divide-slate-100 text-sm">
        {pedido.itens_pedidos.map((item) => (
          <li key={item.id_item_pedido} className="flex justify-between py-1">
            <span>
              {item.quantidade}× {item.produtos?.nome}
            </span>
            <span className="text-slate-500">{moeda(item.preco_unitario * item.quantidade)}</span>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <p className="font-bold">Total: {moeda(pedido.valor_total)}</p>
        {children}
      </div>
    </article>
  )
}

export default PedidoCard
