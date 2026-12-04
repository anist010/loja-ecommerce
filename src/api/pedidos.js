import { supabase, checar } from '../lib/supabase'

const CAMPOS = '*, perfis(nome), itens_pedidos(id_item_pedido, quantidade, preco_unitario, produtos(nome))'

// O banco (função criar_pedido) calcula preços, total e baixa o estoque.
export async function criarPedido(itens) {
  const payload = itens.map((item) => ({ id_produto: item.id_produto, quantidade: item.quantidade }))
  return checar(await supabase.rpc('criar_pedido', { p_itens: payload }))
}

export async function listarMeusPedidos(userId) {
  return checar(
    await supabase.from('pedidos').select(CAMPOS).eq('user_id', userId).order('data_pedido', { ascending: false }),
  )
}

export async function listarTodosPedidos() {
  return checar(await supabase.from('pedidos').select(CAMPOS).order('data_pedido', { ascending: false }))
}

export async function atualizarStatusPedido({ id_pedido, status }) {
  return checar(await supabase.from('pedidos').update({ status }).eq('id_pedido', id_pedido))
}
