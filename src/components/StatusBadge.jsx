const cores = {
  pendente: 'bg-yellow-100 text-yellow-800',
  pago: 'bg-blue-100 text-blue-800',
  enviado: 'bg-indigo-100 text-indigo-800',
  entregue: 'bg-green-100 text-green-800',
  cancelado: 'bg-red-100 text-red-800',
}

export const STATUS = Object.keys(cores)

function StatusBadge({ status }) {
  return <span className={`rounded-full px-2 py-1 text-xs font-medium capitalize ${cores[status]}`}>{status}</span>
}

export default StatusBadge
