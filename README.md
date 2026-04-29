# Desafio Técnico — Danilo Gardin

Este repositório contém a solução completa do desafio técnico para a vaga de **Desenvolvedor Front End — Angular**.

O desafio é composto por:

- **Perguntas teóricas e exercícios de refatoração** (TypeScript, RxJS, Angular Signals, etc.)
- **Item 3.2** — Implementação de gerenciamento de estado com NgRx (Lista de Tarefas)
- **Item 4** — Aplicação Angular com listagem, filtro, paginação e cadastro/edição de usuários

---

## 📁 Estrutura deste repositório

```
TestAngular/
├── docs/                       ← Enunciado original do desafio
├── respostas/                  ← Respostas escritas (refatoração, generics, RxJS, etc.)
└── desafioPraticoAngular/      ← Aplicação Angular (Itens 3.2 e 4) — código rodável
```

### 📂 `/docs`

Contém o documento original do desafio (`desafio_frontend_attus.docx`) recebido para a avaliação.

### 📂 `/respostas`

Respostas em formato Markdown para as perguntas teóricas e exercícios escritos do desafio:

| Arquivo | Item do desafio |
|---|---|
| `1.1.-Refatoração.md` | TypeScript: refatoração de código com `any`, loops imperativos, etc. |
| `1.2.-Generics-e-tipos-utilitários.md` | TypeScript: função genérica `filtrarEPaginar<T>` |
| `2.1.-Change-Detection-e-OnPush.md` | Angular: bug com `OnPush` + `setInterval` |
| `2.2.-RxJS-eliminando-subscriptions-aninhadas.md` | RxJS: eliminação de subscribes aninhados com `switchMap` |
| `2.3.-RxJS-busca-com-debounce.md` | RxJS: campo de busca reativo com debounce |
| `2.4.-Performance-OnPush-e-trackBy.md` | Performance: `trackBy` + `OnPush` |
| `3.1.-Angular-Signals-estado-local.md` | Signals: contador de carrinho com `signal`/`computed`/`effect` |

### 📂 `/desafioPraticoAngular`

**Aplicação Angular completa rodando localmente**, contemplando:

- **Item 3.2** — Lista de Tarefas com NgRx (Actions, Reducer, Selectors, Effects)
- **Item 4** — Listagem de Usuários com filtro/paginação + Modal de cadastro/edição

> 📖 **Veja o [README da aplicação](./desafioPraticoAngular/README.md)** para instruções detalhadas de instalação, execução, testes e arquitetura.

---

## 🚀 Como rodar a aplicação rapidamente

```bash
# Entrar na pasta do projeto Angular
cd desafioPraticoAngular

# Instalar dependências
npm install

# Em um terminal 1 — rodar a API mockada
npm run mock-api

# Em outro terminal 2 — rodar a aplicação
npm start
```

Acesse `http://localhost:4200` no navegador.

Para detalhes completos (pré-requisitos, scripts, cobertura de testes, decisões arquiteturais), veja o [README do desafioPraticoAngular](./desafioPraticoAngular/README.md).

---

## 🧪 Stack utilizada

| Tecnologia | Versão |
|---|---|
| Angular | 21 |
| Nx | 22 |
| NgRx | 21 |
| Angular Material | 21 |
| Vitest | 4 |
| TypeScript | 5.9 |
| Node.js | ≥ 20 |

---

## ✅ Cumprimento dos requisitos

### Item 3.2 — NgRx
Implementado em `/desafioPraticoAngular/libs/todos/data-access` com testes (~100% cobertura).

### Item 4 — Desafio Prático
Implementado em `/desafioPraticoAngular/libs/users/*`:

- ✅ Listagem com cards (nome, email, editar)
- ✅ Filtro por nome com debounce 300ms
- ✅ Loading e mensagem de erro
- ✅ Modal de cadastro/edição com form reativo
- ✅ Validação de email, CPF (com dígito verificador) e telefone

### Diferenciais entregues

- ✅ **Nx Monorepo** com 8 libs separadas em camadas
- ✅ **Paginação** com `MatPaginator`
- ✅ **Validação de formato** de email, CPF e telefone
- ✅ **Máscaras de CPF/telefone** com directives customizadas
- ✅ **Layout responsivo** (desktop/tablet/mobile)
- ✅ **Cobertura de testes ~95%** (110 testes)

---

**Desenvolvido por Danilo Gardin.**