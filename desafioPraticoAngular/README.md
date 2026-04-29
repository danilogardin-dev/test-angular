# Desafio Técnico —  Frontend Angular

Aplicação Angular 21 + Nx Monorepo construída como solução para o desafio técnico de Desenvolvedor Front End.

Implementa duas features principais:

- **Lista de Tarefas** — item 3.2 do word, gerenciamento de estado com **NgRx** (Actions, Reducer, Selectors, Effects)
- **Cadastro de Usuários** — item 4 listagem com filtro/paginação + modal de cadastro/edição com **Signals** + Service global

---

## 📋 Sumário

- [Stack](#-stack)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Execução](#-execução)
- [Testes](#-testes)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Cobertura dos requisitos](#-cobertura-dos-requisitos)
- [Decisões técnicas](#-decisões-técnicas)

---

## 🛠 Stack

| Camada | Tecnologia |
|---|---|
| Framework | Angular 21 |
| Monorepo | Nx 22 |
| State management (Todos) | NgRx 21 |
| State management (Usuários) | Angular Signals + Service |
| UI | Angular Material 21 |
| Forms | Reactive Forms |
| HTTP | HttpClient |
| Testes | Vitest 4 |
| Mock API | json-server |
| Linting | ESLint + angular-eslint |

---

## ⚙ Pré-requisitos

### Node.js (versão 20 ou superior)

#### macOS / Linux (recomendado via nvm)

```bash
# Instalar nvm (se ainda não tem)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# Reabrir o terminal e instalar Node 20
nvm install 20
nvm use 20
```

#### Windows

Baixar e instalar do [site oficial](https://nodejs.org/) — versão **LTS (20.x ou superior)**.

#### Verificar instalação

```bash
node --version    # deve mostrar v20.x.x ou superior
npm --version     # deve mostrar 10.x.x ou superior
```

---

## 📦 Instalação

```bash
# Clonar o repositório
git clone https://github.com/danilogardin-dev/test-angular.git
cd test-angular/desafioPraticoAngular

# Instalar dependências
npm install
```

> ⚠ A instalação demora alguns minutos na primeira vez (Angular 21 + Material + NgRx + Nx).

---

## 🚀 Execução

A aplicação consome dados de uma **API mockada com JSON Server**. Por isso, é preciso rodar **dois serviços simultaneamente** em **terminais separados**:

### Terminal 1 — Mock API (porta 3000)

```bash
npm run mock-api
```

A API ficará disponível em:

- `http://localhost:3000/usuarios`
- `http://localhost:3000/todos`

### Terminal 2 — Aplicação Angular (porta 4200)

```bash
npm start
```

Acesse `http://localhost:4200` no navegador.

A aplicação abrirá na rota `/usuarios` por padrão.

### Rotas disponíveis

| Rota | Descrição |
|---|---|
| `/usuarios` | Listagem + cadastro/edição de usuários (Item 4) |
| `/todos` | Lista de tarefas com NgRx (Item 3.2) |

---

## 🧪 Testes

### Executar todos os testes

```bash
npm test
```

Esperado: **9 projetos passando, 110 testes**.

### Executar com relatório de cobertura

```bash
npm run test:coverage
```

Test all
```bash
npx nx run-many --target=test --all --watch=false --coverage --skip-nx-cache --output-style=stream
```

### Rodar testes de um projeto específico

```bash
npx nx test todos-data-access
npx nx test users-feature-modal
# ... (qualquer das 9 libs)
```

### Cobertura atual

| Métrica | Valor |
|---|---|
| Tests | **110 passed** |
| Statements | ~95% |
| Branches | ~80% |
| Functions | ~94% |
| Lines | ~95% |

Bem acima do mínimo exigido de 60%.

---

## 📁 Estrutura do projeto

```
desafioPraticoAngular/
├── apps/
│   └── shell/                          ← App Angular principal
│       └── src/app/
│           ├── app.config.ts           ← Provedores globais (Store, Effects, HttpClient, Animations)
│           ├── app.routes.ts           ← Lazy routes para Todos e Usuários
│           └── app.{ts,html,scss}      ← Layout principal com toolbar
│
├── libs/
│   ├── todos/
│   │   ├── data-access/                ← NgRx (Actions, Reducer, Selectors, Effects)
│   │   └── feature/                    ← ListaTodosComponent
│   │
│   ├── users/
│   │   ├── data-access/                ← Usuario model, Service HTTP, UsuariosStore (Signals)
│   │   ├── feature-list/               ← ListaUsuariosComponent (busca + paginação + FAB)
│   │   ├── feature-modal/              ← ModalUsuarioComponent (cadastro/edição)
│   │   └── ui/                         ← CardUsuarioComponent (apresentacional)
│   │
│   └── shared/
│       ├── util-validators/            ← cpfValidator, telefoneValidator
│       └── util-masks/                 ← CpfMaskDirective, TelefoneMaskDirective
│
├── mock-api/
│   └── db.json                         ← Banco de dados mock (JSON Server)
│
├── nx.json
├── package.json
├── tsconfig.base.json
└── vitest.workspace.ts
```

### Por que esta separação de libs?

O Nx incentiva separar código em camadas:

| Camada | Pode importar | Não pode importar |
|---|---|---|
| `feature-*` | `data-access`, `ui`, `util-*` | outras `feature-*` |
| `data-access` | `util-*` | `feature-*`, `ui` |
| `ui` | `util-*` | `feature-*`, `data-access` |
| `util-*` | (nada) | tudo o resto |

Isso evita acoplamentos não-intencionais e protege a arquitetura conforme o projeto cresce.

---

## ✅ Cobertura dos requisitos

### Item 3.2 — NgRx (Lista de Tarefas)

| Requisito | Status | Localização |
|---|---|---|
| Actions: `loadTodos`, `loadTodosSuccess`, `loadTodosError`, `toggleTodoComplete` | ✅ | `libs/todos/data-access/src/lib/todos.actions.ts` |
| Reducer com `createReducer` e estado tipado | ✅ | `libs/todos/data-access/src/lib/todos.reducer.ts` |
| Selectors `selectAllTodos` e `selectPendingTodos` (+ extras) | ✅ | `libs/todos/data-access/src/lib/todos.selectors.ts` |
| Effect com HTTP mockada + dispatch de sucesso/erro | ✅ | `libs/todos/data-access/src/lib/todos.effects.ts` |

### Item 4 — Desafio Prático (Usuários)

| Requisito | Status |
|---|---|
| Listagem com cards (nome, email, editar) | ✅ |
| Filtro por nome com debounce de 300ms | ✅ |
| Estado de loading | ✅ |
| Mensagem de erro em caso de falha | ✅ |
| Modal de cadastro/edição com `MatDialog` | ✅ |
| Form reativo com 5 campos validados | ✅ |
| Botão Salvar desabilitado se inválido | ✅ |
| Edição preenche o form automaticamente | ✅ |

### 4.2 — Requisitos técnicos

| Requisito | Status | Detalhes |
|---|---|---|
| 2+ operadores RxJS além de `map`/`tap` | ✅ | `switchMap`, `debounceTime`, `distinctUntilChanged`, `catchError` |
| Componentes standalone | ✅ | Todos os 6 componentes + 2 directives |
| Sem memory leak | ✅ | `takeUntilDestroyed`, `async pipe`, Signals |
| Cobertura > 60% | ✅ | ~95% statements |

### 4.3 — Diferenciais implementados

- ✅ **Nx Monorepo** com 8 libs separadas em camadas (data-access, feature, ui, util)
- ✅ **Paginação** com `MatPaginator`
- ✅ **Validação de formato** — email (`Validators.email`), CPF (com dígitos verificadores), telefone (com regras de DDD/celular/fixo)
- ✅ **Máscaras de input** com directives customizadas (sem dependência externa)
- ✅ **Layout responsivo** (desktop, tablet, mobile)
- ✅ **Modal sem cantos arredondados** (próximo ao protótipo)
- ✅ **FAB vermelho** estilizado conforme o desafio

---

## 🎯 Decisões técnicas

### Por que NgRx para Todos e Signals para Usuários?

O desafio aceita "NgRx **ou** Signals" e quis demonstrar competência nas **duas abordagens**, escolhendo cada uma conforme o caso de uso:

- **NgRx** para Todos — feature simples mas com ciclo claro de side-effects (HTTP), ideal para mostrar o padrão Action/Reducer/Effect com tipagem forte e DevTools.
- **Signals + Service** para Usuários — feature mais complexa (CRUD + filtro + paginação) onde o boilerplate do NgRx seria excessivo. Signals oferecem reatividade fina-granular com menos código.

### Validação customizada de CPF (com dígitos verificadores)

O validador `cpfValidator` não apenas verifica o formato, mas calcula os dois dígitos verificadores (DV1 e DV2) seguindo o algoritmo oficial da Receita Federal. Também rejeita sequências repetidas (`111.111.111-11`, etc.) que são tecnicamente válidas pelo formato mas inválidas como CPF real.

### Máscaras sem `ngx-mask`

Optei por implementar diretivas customizadas (`CpfMaskDirective`, `TelefoneMaskDirective`) em vez de usar `ngx-mask`. Razões:

1. A versão atual do `ngx-mask` ainda **não tem suporte oficial para Angular 21** (issue aberta no repo).
2. Apenas dois campos precisam de máscara — uma diretiva de 20 linhas resolve sem dependência externa.
3. As funções `formatarCpf`/`formatarTelefone` ficam **testáveis isoladamente** (100% cobertura).

### Estado lazy-loaded por rota

A feature de NgRx usa `provideState` e `provideEffects` **na rota**, não globalmente. Isso significa que o reducer e os effects de Todos só são carregados quando o usuário navega para `/todos`. Mantém o bundle inicial enxuto.

```typescript
{
  path: 'todos',
  providers: [provideState(todosFeature), provideEffects(TodosEffects)],
  loadComponent: () => import('@desafio-pratico-angular/todos-feature').then(m => m.ListaTodosComponent),
}
```

### Layout responsivo

Três breakpoints principais:

- **Desktop (>1024px)** — modal com 980px, campos lado a lado, toolbar completa
- **Tablet (700-1024px)** — modal flexível, conteúdo se adapta
- **Mobile (<700px)** — modal ocupa 95% da viewport, campos do form empilhados, toolbar reduzida (só ícones)

---

## 📜 Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm start` | Inicia o servidor de desenvolvimento (porta 4200) |
| `npm run mock-api` | Inicia o JSON Server (porta 3000) |
| `npm test` | Roda todos os testes |
| `npm run test:coverage` | Roda testes com relatório de cobertura |
| `npm run lint` | Roda ESLint em todos os projetos |
| `npm run build` | Build de produção do app `shell` |
| `npm run graph` | Abre visualização gráfica das dependências entre libs |

---

## 🏗 Possíveis evoluções

Pensando em como o projeto poderia crescer:

- **Validação cross-field** entre `tipoTelefone` e `telefone` (celular precisa ter 11 dígitos, fixo 10) — atualmente validado de forma genérica
- **Toast/Snackbar** ao salvar/excluir com sucesso ou erro
- **Testes E2E** com Cypress ou Playwright
- **Confirmação antes de excluir** (método `excluir()` já existe no `UsuariosStore`, falta a UI)
- **CI** com GitHub Actions rodando lint + test + build
- **Threshold de cobertura** no Vitest para travar regressão

---

**Desenvolvido por Danilo Gardin.**
