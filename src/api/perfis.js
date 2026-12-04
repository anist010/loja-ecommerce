import { supabase, checar } from '../lib/supabase'

export async function buscarPerfil(userId) {
  return checar(await supabase.from('perfis').select('*').eq('user_id', userId).maybeSingle())
}
