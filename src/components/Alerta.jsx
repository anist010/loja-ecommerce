const estilos = {
  erro: 'border-red-200 bg-red-50 text-red-700',
  sucesso: 'border-green-200 bg-green-50 text-green-700',
  info: 'border-slate-200 bg-white text-slate-600',
}

function Alerta({ tipo = 'info', children }) {
  return (
    <div role={tipo === 'erro' ? 'alert' : 'status'} className={`rounded-lg border p-3 text-sm ${estilos[tipo]}`}>
      {children}
    </div>
  )
}

export default Alerta
