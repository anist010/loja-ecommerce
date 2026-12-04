import { createContext, useContext, useEffect, useState } from 'react'

const CarrinhoContext = createContext(null)

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState(() => JSON.parse(localStorage.getItem('carrinho') ?? '[]'))

  useEffect(() => {
    localStorage.setItem('carrinho', JSON.stringify(itens))
  }, [itens])

  function adicionar(produto) {
    setItens((atuais) => {
      const existente = atuais.find((item) => item.id_produto === produto.id_produto)
      if (existente) {
        return atuais.map((item) =>
          item.id_produto === produto.id_produto
            ? { ...item, quantidade: Math.min(item.quantidade + 1, produto.estoque) }
            : item,
        )
      }
      const { id_produto, nome, preco, imagem_url, estoque } = produto
      return [...atuais, { id_produto, nome, preco, imagem_url, estoque, quantidade: 1 }]
    })
  }

  function alterarQuantidade(id_produto, quantidade) {
    setItens((atuais) =>
      atuais.map((item) =>
        item.id_produto === id_produto
          ? { ...item, quantidade: Math.max(1, Math.min(quantidade, item.estoque)) }
          : item,
      ),
    )
  }

  function remover(id_produto) {
    setItens((atuais) => atuais.filter((item) => item.id_produto !== id_produto))
  }

  const valor = {
    itens,
    adicionar,
    alterarQuantidade,
    remover,
    limpar: () => setItens([]),
    quantidadeTotal: itens.reduce((soma, item) => soma + item.quantidade, 0),
    total: itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0),
  }

  return <CarrinhoContext.Provider value={valor}>{children}</CarrinhoContext.Provider>
}

export function useCarrinho() {
  return useContext(CarrinhoContext)
}
