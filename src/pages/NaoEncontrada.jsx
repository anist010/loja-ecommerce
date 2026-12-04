import { Link } from 'react-router-dom'

function NaoEncontrada() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-3xl font-bold text-slate-700">Página não encontrada</h1>
      <Link to="/" className="mt-4 inline-block font-medium text-indigo-600">Voltar ao catálogo</Link>
    </section>
  )
}

export default NaoEncontrada
