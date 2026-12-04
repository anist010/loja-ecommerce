import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { excluirProduto, listarProdutos, salvarProduto } from '../../api/produtos'
import { listarCategorias } from '../../api/categorias'
import { moeda } from '../../lib/formatar'
import Campo, { classeBotao, classeInput } from '../../components/Campo'
import Carregando from '../../components/Carregando'
import Alerta from '../../components/Alerta'

const VAZIO = { id_categoria: '', nome: '', descricao: '', preco: '', estoque: '', imagem_url: '', ativo: true }

function AdminProdutos() {
  const queryClient = useQueryClient()
  const [formulario, setFormulario] = useState(VAZIO)
  const [mensagem, setMensagem] = useState(null)

  const produtos = useQuery({ queryKey: ['produtos', 'admin'], queryFn: () => listarProdutos() })
  const categorias = useQuery({ queryKey: ['categorias', 'admin'], queryFn: () => listarCategorias() })

  function aoConcluir(texto) {
    setMensagem({ tipo: 'sucesso', texto })
    queryClient.invalidateQueries({ queryKey: ['produtos'] })
  }
  const aoFalhar = (erro) => setMensagem({ tipo: 'erro', texto: erro.message })

  const salvar = useMutation({
    mutationFn: salvarProduto,
    onSuccess: (_d, dados) => {
      aoConcluir(dados.id_produto ? 'Produto atualizado.' : 'Produto criado.')
      setFormulario(VAZIO)
    },
    onError: aoFalhar,
  })
  const alternar = useMutation({ mutationFn: salvarProduto, onSuccess: () => aoConcluir('Situação alterada.'), onError: aoFalhar })
  const excluir = useMutation({ mutationFn: excluirProduto, onSuccess: () => aoConcluir('Produto excluído.'), onError: aoFalhar })

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setFormulario({ ...formulario, [name]: type === 'checkbox' ? checked : value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    salvar.mutate({
      ...formulario,
      id_categoria: Number(formulario.id_categoria),
      preco: Number(formulario.preco),
      estoque: Number(formulario.estoque),
      descricao: formulario.descricao || null,
      imagem_url: formulario.imagem_url || null,
    })
  }

  function editar(p) {
    setFormulario({
      id_produto: p.id_produto,
      id_categoria: String(p.id_categoria),
      nome: p.nome,
      descricao: p.descricao ?? '',
      preco: p.preco,
      estoque: p.estoque,
      imagem_url: p.imagem_url ?? '',
      ativo: p.ativo,
    })
    setMensagem(null)
  }

  return (
    <section>
      <h1 className="text-2xl font-bold">Produtos</h1>

      <div className="mt-4 grid gap-6 lg:grid-cols-[340px_1fr]">
        <form onSubmit={handleSubmit} className="space-y-4 self-start rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold">{formulario.id_produto ? 'Editar produto' : 'Novo produto'}</h2>
          <Campo label="Nome">
            <input name="nome" required value={formulario.nome} onChange={handleChange} className={classeInput} />
          </Campo>
          <Campo label="Categoria">
            <select name="id_categoria" required value={formulario.id_categoria} onChange={handleChange} className={classeInput}>
              <option value="">Selecione...</option>
              {categorias.data?.map((c) => (
                <option key={c.id_categoria} value={c.id_categoria}>
                  {c.nome}{!c.ativo && ' (inativa)'}
                </option>
              ))}
            </select>
          </Campo>
          <Campo label="Descrição">
            <textarea name="descricao" rows={2} value={formulario.descricao} onChange={handleChange} className={classeInput} />
          </Campo>
          <div className="grid grid-cols-2 gap-3">
            <Campo label="Preço (R$)">
              <input type="number" name="preco" required min="0" step="0.01" value={formulario.preco} onChange={handleChange} className={classeInput} />
            </Campo>
            <Campo label="Estoque">
              <input type="number" name="estoque" required min="0" step="1" value={formulario.estoque} onChange={handleChange} className={classeInput} />
            </Campo>
          </div>
          <Campo label="URL da imagem">
            <input type="url" name="imagem_url" value={formulario.imagem_url} onChange={handleChange} className={classeInput} />
          </Campo>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="ativo" checked={formulario.ativo} onChange={handleChange} /> Ativo (visível no catálogo)
          </label>
          <div className="flex gap-2">
            <button type="submit" disabled={salvar.isPending} className={classeBotao}>
              {salvar.isPending ? 'Salvando...' : 'Salvar'}
            </button>
            {formulario.id_produto && (
              <button type="button" onClick={() => setFormulario(VAZIO)} className="px-3 text-sm text-slate-600">
                Cancelar
              </button>
            )}
          </div>
        </form>

        <div className="space-y-3">
          {mensagem && <Alerta tipo={mensagem.tipo}>{mensagem.texto}</Alerta>}
          {produtos.isLoading && <Carregando />}
          {produtos.isError && <Alerta tipo="erro">{produtos.error.message}</Alerta>}

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="p-3">Produto</th>
                  <th className="p-3">Categoria</th>
                  <th className="p-3">Preço</th>
                  <th className="p-3">Estoque</th>
                  <th className="p-3">Situação</th>
                  <th className="p-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {produtos.data?.map((p) => (
                  <tr key={p.id_produto}>
                    <td className="p-3 font-medium">{p.nome}</td>
                    <td className="p-3 text-slate-500">{p.categorias?.nome}</td>
                    <td className="p-3">{moeda(p.preco)}</td>
                    <td className={`p-3 ${p.estoque === 0 ? 'font-semibold text-red-600' : ''}`}>{p.estoque}</td>
                    <td className="p-3">{p.ativo ? 'Ativo' : 'Inativo'}</td>
                    <td className="space-x-3 whitespace-nowrap p-3 text-right">
                      <button onClick={() => editar(p)} className="text-indigo-600">Editar</button>
                      <button onClick={() => alternar.mutate({ id_produto: p.id_produto, ativo: !p.ativo })} className="text-slate-600">
                        {p.ativo ? 'Desativar' : 'Ativar'}
                      </button>
                      <button
                        onClick={() => confirm(`Excluir "${p.nome}"?`) && excluir.mutate(p.id_produto)}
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

export default AdminProdutos
