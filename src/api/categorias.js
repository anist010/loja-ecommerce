import { supabase, checar } from '../lib/supabase'

export async function listarCategorias({ somenteAtivas = false } = {}) {
  let consulta = supabase.from('categorias').select('*').order('nome')
  if (somenteAtivas) consulta = consulta.eq('ativo', true)
  return checar(await consulta)
}

export async function salvarCategoria({ id_categoria, ...dados }) {
  const consulta = id_categoria
    ? supabase.from('categorias').update(dados).eq('id_categoria', id_categoria)
    : supabase.from('categorias').insert(dados)
  return checar(await consulta)
}

export async function excluirCategoria(id) {
  return checar(await supabase.from('categorias').delete().eq('id_categoria', id))
}
