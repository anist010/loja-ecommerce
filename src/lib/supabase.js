import { createClient } from '@supabase/supabase-js'

// Valores vêm do arquivo .env (veja .env.example). A chave anon/publishable é pública:
// quem protege os dados é o RLS configurado no banco (supabase/schema.sql).
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
)

// Converte a resposta do Supabase em dado ou em erro com mensagem amigável.
export function checar({ data, error }) {
  if (error) {
    if (error.code === '23503') {
      throw new Error('Este registro está em uso e não pode ser excluído. Desative-o em vez de excluir.')
    }
    throw new Error(error.message)
  }
  return data
}
