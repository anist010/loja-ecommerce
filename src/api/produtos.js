import { supabase, checar } from '../lib/supabase'

export async function listarProdutos({ somenteAtivos = false } = {}) {
  let consulta = supabase.from('produtos').select('*, categorias(nome, ativo)').order('nome')
  if (somenteAtivos) consulta = consulta.eq('ativo', true)
  const produtos = checar(await consulta)
  // admin enxerga categorias inativas via RLS; no catálogo elas não devem aparecer
  return somenteAtivos ? produtos.filter((p) => p.categorias?.ativo) : produtos
}

export async function salvarProduto({ id_produto, ...dados }) {
  const consulta = id_produto
    ? supabase.from('produtos').update(dados).eq('id_produto', id_produto)
    : supabase.from('produtos').insert(dados)
  return checar(await consulta)
}

export async function excluirProduto(id) {
  return checar(await supabase.from('produtos').delete().eq('id_produto', id))
}
