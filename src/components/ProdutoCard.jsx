import { moeda } from '../lib/formatar'

function ProdutoCard({ produto, onAdicionar }) {
  const esgotado = produto.estoque === 0

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {produto.imagem_url ? (
        <img src={produto.imagem_url} alt={produto.nome} className="aspect-[4/3] w-full object-cover" />
      ) : (
        <div className="flex aspect-[4/3] items-center justify-center bg-slate-100 text-slate-400">Sem imagem</div>
      )}

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs uppercase tracking-wide text-indigo-600">{produto.categorias?.nome}</p>
        <h3 className="mt-1 font-semibold">{produto.nome}</h3>
        <p className="mt-1 flex-1 text-sm text-slate-500">{produto.descricao}</p>

        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-lg font-bold">{moeda(produto.preco)}</p>
            <p className={`text-xs ${esgotado ? 'text-red-600' : 'text-slate-500'}`}>
              {esgotado ? 'Esgotado' : `${produto.estoque} em estoque`}
            </p>
          </div>

          <button
            onClick={() => onAdicionar(produto)}
            disabled={esgotado}
            className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-40"
          >
            Adicionar
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProdutoCard
