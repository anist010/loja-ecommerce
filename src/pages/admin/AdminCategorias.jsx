import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { excluirCategoria, listarCategorias, salvarCategoria } from '../../api/categorias'
import Campo, { classeBotao, classeInput } from '../../components/Campo'
import Carregando from '../../components/Carregando'
import Alerta from '../../components/Alerta'

const VAZIO = { nome: '', descricao: '', ativo: true }

function AdminCategorias() {
  const queryClient = useQueryClient()
  const [formulario, setFormulario] = useState(VAZIO)
  const [mensagem, setMensagem] = useState(null)

  const { data: categorias, isLoading, isError, error } = useQuery({
    queryKey: ['categorias', 'admin'],
    queryFn: () => listarCategorias(),
  })

  function aoConcluir(texto) {
    setMensagem({ tipo: 'sucesso', texto })
    queryClient.invalidateQueries({ queryKey: ['categorias'] })
    queryClient.invalidateQueries({ queryKey: ['produtos'] })
  }
  const aoFalhar = (erro) => setMensagem({ tipo: 'erro', texto: erro.message })

  const salvar = useMutation({
    mutationFn: salvarCategoria,
    onSuccess: (_d, dados) => {
      aoConcluir(dados.id_categoria ? 'Categoria atualizada.' : 'Categoria criada.')
      setFormulario(VAZIO)
    },
    onError: aoFalhar,
  })
  const alternar = useMutation({ mutationFn: salvarCategoria, onSuccess: () => aoConcluir('Situação alterada.'), onError: aoFalhar })
  const excluir = useMutation({ mutationFn: excluirCategoria, onSuccess: () => aoConcluir('Categoria excluída.'), onError: aoFalhar })

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setFormulario({ ...formulario, [name]: type === 'checkbox' ? checked : value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    salvar.mutate({ ...formulario, descricao: formulario.descricao || null })
  }

  function editar(categoria) {
    setFormulario({ ...categoria, descricao: categoria.descricao ?? '' })
    setMensagem(null)
  }

  return (
    <section>
      <h1 className="text-2xl font-bold">Categorias</h1>

      <div className="mt-4 grid gap-6 lg:grid-cols-[340px_1fr]">
        <form onSubmit={handleSubmit} className="space-y-4 self-start rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold">{formulario.id_categoria ? 'Editar categoria' : 'Nova categoria'}</h2>
          <Campo label="Nome">
            <input name="nome" required value={formulario.nome} onChange={handleChange} className={classeInput} />
          </Campo>
          <Campo label="Descrição">
            <textarea name="descricao" rows={3} value={formulario.descricao} onChange={handleChange} className={classeInput} />
          </Campo>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="ativo" checked={formulario.ativo} onChange={handleChange} /> Ativa
          </label>
          <div className="flex gap-2">
            <button type="submit" disabled={salvar.isPending} className={classeBotao}>
              {salvar.isPending ? 'Salvando...' : 'Salvar'}
            </button>
            {formulario.id_categoria && (
              <button type="button" onClick={() => setFormulario(VAZIO)} className="px-3 text-sm text-slate-600">
                Cancelar
              </button>
            )}
          </div>
        </form>

        <div className="space-y-3">
          {mensagem && <Alerta tipo={mensagem.tipo}>{mensagem.texto}</Alerta>}
          {isLoading && <Carregando />}
          {isError && <Alerta tipo="erro">{error.message}</Alerta>}

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="p-3">Nome</th>
                  <th className="p-3">Descrição</th>
                  <th className="p-3">Situação</th>
                  <th className="p-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {categorias?.map((c) => (
                  <tr key={c.id_categoria}>
                    <td className="p-3 font-medium">{c.nome}</td>
                    <td className="p-3 text-slate-500">{c.descricao}</td>
                    <td className="p-3">{c.ativo ? 'Ativa' : 'Inativa'}</td>
                    <td className="space-x-3 whitespace-nowrap p-3 text-right">
                      <button onClick={() => editar(c)} className="text-indigo-600">Editar</button>
                      <button onClick={() => alternar.mutate({ id_categoria: c.id_categoria, ativo: !c.ativo })} className="text-slate-600">
                        {c.ativo ? 'Desativar' : 'Ativar'}
                      </button>
                      <button
                        onClick={() => confirm(`Excluir "${c.nome}"?`) && excluir.mutate(c.id_categoria)}
                        className="text-red-600"
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AdminCategorias
