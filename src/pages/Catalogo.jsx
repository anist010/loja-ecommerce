import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { listarProdutos } from '../api/produtos'
import { listarCategorias } from '../api/categorias'
import { useCarrinho } from '../context/CarrinhoContext'
import ProdutoCard from '../components/ProdutoCard'
import Carregando from '../components/Carregando'
import Alerta from '../components/Alerta'
import { classeInput } from '../components/Campo'

function Catalogo() {
  const { adicionar } = useCarrinho()
  const [busca, setBusca] = useState('')
  const [idCategoria, setIdCategoria] = useState('')
  const [mensagem, setMensagem] = useState('')

  const produtos = useQuery({
    queryKey: ['produtos', 'catalogo'],
    queryFn: () => listarProdutos({ somenteAtivos: true }),
  })
  const categorias = useQuery({
    queryKey: ['categorias', 'ativas'],
    queryFn: () => listarCategorias({ somenteAtivas: true }),
  })

  function handleAdicionar(produto) {
    adicionar(produto)
    setMensagem(`"${produto.nome}" adicionado ao carrinho.`)
  }

  const exibidos = (produtos.data ?? []).filter(
    (p) =>
      (!idCategoria || p.id_categoria === Number(idCategoria)) &&
      p.nome.toLowerCase().includes(busca.toLowerCase()),
  )

  return (
    <section>
      <h1 className="text-2xl font-bold">Catálogo</h1>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_220px]">
        <input
          type="search"
          placeholder="Buscar produto..."
          aria-label="Buscar produto"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className={classeInput}
        />
        <select
          aria-label="Filtrar por categoria"
          value={idCategoria}
          onChange={(e) => setIdCategoria(e.target.value)}
          className={classeInput}
        >
          <option value="">Todas as categorias</option>
          {categorias.data?.map((c) => (
            <option key={c.id_categoria} value={c.id_categoria}>
              {c.nome}
            </option>
          ))}
        </select>
      </div>

      {mensagem && <div className="mt-4"><Alerta tipo="sucesso">{mensagem}</Alerta></div>}

      <div className="mt-6">
        {produtos.isLoading && <Carregando texto="Carregando produtos..." />}
        {produtos.isError && <Alerta tipo="erro">Não foi possível carregar os produtos: {produtos.error.message}</Alerta>}
        {produtos.isSuccess && exibidos.length === 0 && <Alerta>Nenhum produto encontrado.</Alerta>}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {exibidos.map((produto) => (
            <ProdutoCard key={produto.id_produto} produto={produto} onAdicionar={handleAdicionar} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Catalogo
