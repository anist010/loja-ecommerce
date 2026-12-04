function Carregando({ texto = 'Carregando...' }) {
  return (
    <div className="flex items-center gap-3 p-6 text-slate-500" role="status">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
      {texto}
    </div>
  )
}

export default Carregando
