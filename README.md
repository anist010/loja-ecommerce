# Loja — Plataforma de E-commerce e Gestão de Pedidos

**Objetivo:** gerenciar o catálogo de produtos e permitir que clientes façam pedidos.

- **Admin:** gerencia categorias, produtos e pedidos (muda o status).
- **Usuário:** consulta produtos, monta o carrinho e realiza pedidos; vê só os próprios pedidos.

## Arquitetura (Opção 1 — Supabase)

```
React + Vite (Vercel)
   ↓  @supabase/supabase-js  +  TanStack Query
Supabase
 ├── Authentication  → login / cadastro (e-mail e senha)
 ├── PostgreSQL      → tabelas do domínio
 ├── API / SDK       → consultas e a função criar_pedido (RPC)
 └── RLS             → permissões reais por perfil
```

**Frontend controla o que o usuário vê** (menu, rotas protegidas).
**Supabase controla o que o usuário pode fazer** (RLS + função `criar_pedido`).

## Banco de dados

```
PERFIS(id_perfil, user_id, nome, perfil, created_at)
CATEGORIAS(id_categoria, nome, descricao, ativo)
PRODUTOS(id_produto, id_categoria → CATEGORIAS, nome, descricao, preco, estoque, imagem_url, ativo)
PEDIDOS(id_pedido, user_id → PERFIS, data_pedido, valor_total, status)
ITENS_PEDIDOS(id_item_pedido, id_pedido → PEDIDOS, id_produto → PRODUTOS, quantidade, preco_unitario)
```

Tudo em [`supabase/schema.sql`](supabase/schema.sql): tabelas, trigger que cria o perfil no cadastro,
função `is_admin()`, função `criar_pedido()` e políticas RLS.

### Permissões (RLS)

| Tabela | Visitante | Usuário | Admin |
|---|---|---|---|
| categorias / produtos | vê ativos | vê ativos | vê tudo, cria, edita, exclui |
| pedidos | — | vê os seus; cria só via `criar_pedido` | vê todos, muda status |
| itens_pedidos | — | vê os dos seus pedidos | vê todos |
| perfis | — | vê o seu | vê todos |

- O pedido é criado pela função `criar_pedido` no banco: ela pega o **preço do banco**, calcula o
  **total**, confere e **baixa o estoque**. Assim ninguém consegue alterar o preço pelo navegador.
- Todo cadastro novo entra como `usuario`. Ninguém consegue se promover a admin pela API.
- Produto já vendido não pode ser excluído (chave estrangeira): o admin o **desativa**.

## Estrutura do React

```
src/
├── main.jsx              BrowserRouter + QueryClientProvider + AuthProvider + CarrinhoProvider
├── App.jsx               rotas (públicas, logado, admin)
├── lib/
│   ├── supabase.js       cliente Supabase + tratamento de erro
│   └── formatar.js       moeda e data em pt-BR
├── api/                  funções que falam com o Supabase (usadas pelo TanStack Query)
│   ├── categorias.js  produtos.js  pedidos.js  perfis.js
├── context/
│   ├── AuthContext.jsx   sessão, perfil e isAdmin (Context + useContext)
│   └── CarrinhoContext.jsx  carrinho salvo no localStorage
├── components/           reutilizáveis
│   ├── Layout.jsx  Menu.jsx  RotaProtegida.jsx
│   ├── ProdutoCard.jsx  PedidoCard.jsx  StatusBadge.jsx
│   └── Alerta.jsx (erro/sucesso)  Carregando.jsx  Campo.jsx
└── pages/
    ├── Catalogo.jsx  Carrinho.jsx  Login.jsx  Cadastro.jsx  MeusPedidos.jsx  NaoEncontrada.jsx
    └── admin/  AdminCategorias.jsx  AdminProdutos.jsx  AdminPedidos.jsx
```

| Rota | Acesso |
|---|---|
| `/`, `/carrinho`, `/login`, `/cadastro` | público |
| `/meus-pedidos` | usuário logado |
| `/admin/categorias`, `/admin/produtos`, `/admin/pedidos` | somente admin |

**Fluxo dos dados:** página → `useQuery`/`useMutation` (TanStack Query) → função em `src/api` →
Supabase (RLS confere a permissão) → resposta → cache do TanStack Query → componentes renderizam
Loading / Erro / Sucesso.

## Como rodar

### 1. Supabase
1. Crie um projeto em <https://supabase.com>.
2. **SQL Editor → New query**: cole todo o conteúdo de `supabase/schema.sql` e clique em **Run**.
3. (Opcional, para testar mais rápido) **Authentication → Sign In / Providers → Email**: desligue
   *Confirm email*.
4. **Project Settings → API**: copie a *Project URL* e a chave *anon/publishable*.

### 2. Projeto local
```bash
npm install
cp .env.example .env      # no Windows: copy .env.example .env
# preencha VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no .env
npm run dev
```

### 3. Criar o admin
Cadastre-se pela aplicação e depois rode no SQL Editor (trocando o e-mail):
```sql
update public.perfis set perfil = 'admin'
 where user_id = (select id from auth.users where email = 'seu-email@exemplo.com');
```
Saia e entre de novo: o menu de admin aparece.

### 4. GitHub + Vercel
```bash
git init
git add .
git commit -m "Primeira versão da loja"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/loja-ecommerce.git
git push -u origin main
```
Na Vercel: **Add New → Project** → importe o repositório → em **Environment Variables** adicione
`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` → **Deploy**.
O `vercel.json` já faz as rotas do React Router funcionarem ao recarregar a página.

> O arquivo `.env` está no `.gitignore` e não vai para o GitHub.

## Roteiro do vídeo (2 min)

1. **(15s) Problema:** loja online; admin cuida do catálogo e dos pedidos, cliente compra.
2. **(20s) Tecnologias:** React + Vite, Tailwind, React Router, TanStack Query, Supabase (Auth +
   PostgreSQL + RLS), GitHub e Vercel.
3. **(25s) Estrutura:** mostrar `pages`, `components`, `api`, `context`; citar ProdutoCard e
   PedidoCard reutilizados, Layout com Outlet, RotaProtegida.
4. **(30s) Auth e permissões:** cadastro cria perfil `usuario` (trigger); admin definido no banco;
   RLS + função `criar_pedido` garantem preço e estoque no servidor; esconder botão não basta.
5. **(30s) Demonstração:** como usuário — catálogo, filtro, carrinho, finalizar, meus pedidos;
   como admin — criar produto, mudar status do pedido; tentar abrir `/admin` como usuário → redireciona.
