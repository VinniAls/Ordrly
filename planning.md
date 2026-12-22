# Ordrly --- Planejamento do MVP

> **Seu negócio, suas regras, seus pedidos.**

Documento de planejamento das sprints para construção do MVP do Ordrly,
uma plataforma SaaS configurável de gestão de pedidos para pequenos e
médios negócios.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![Projeto](https://img.shields.io/badge/projeto-MVP-blue)
![Metodologia](https://img.shields.io/badge/metodologia-sprints-informational)

------------------------------------------------------------------------

## 1. Visão do produto

O **Ordrly** será uma plataforma de gestão de pedidos que permite que
diferentes negócios organizem sua operação em um único sistema, com
configurações adaptáveis ao seu fluxo de trabalho.

### Objetivo do MVP

Entregar uma primeira versão utilizável que permita:

-   Criar uma conta e configurar o espaço de trabalho do negócio.
-   Cadastrar clientes, produtos e categorias.
-   Criar e acompanhar pedidos.
-   Configurar etapas/status do fluxo de pedidos.
-   Registrar pagamentos e informações de entrega.
-   Visualizar indicadores básicos em um dashboard.
-   Consultar informações financeiras e exportar dados.
-   Utilizar o sistema em desktop e dispositivos móveis.

### Princípios do produto

-   **Configuração por negócio:** cada empresa poderá adaptar o sistema
    às suas regras.
-   **Isolamento de dados:** cada espaço de trabalho acessa somente seus
    próprios dados.
-   **Simplicidade:** interface clara e fluxo de uso objetivo.
-   **Evolução segura:** funcionalidades organizadas para permitir
    crescimento futuro.

------------------------------------------------------------------------

## 2. Stack tecnológica planejada

  Camada                    Tecnologia
  ------------------------- --------------------------------
  Monorepo e pacotes        npm workspaces
  Backend                   NestJS + TypeScript
  ORM                       Prisma
  Banco de dados            PostgreSQL
  Frontend                  React + Vite + TypeScript
  Estilização               Tailwind CSS
  Comunicação com API       TanStack Query
  Validação compartilhada   Zod (planejado)
  Testes                    Jest (API) e Vitest (frontend)
  Versionamento             Git e GitHub
  CI                        GitHub Actions
  Ambiente local            Docker

> As tecnologias podem ser ajustadas quando houver uma justificativa
> técnica. A padronização atual do projeto é **npm**; não misturar npm e
> pnpm.

------------------------------------------------------------------------

## 3. Estrutura planejada do repositório

``` text
ordrly/
├── apps/
│   ├── api/                 # API NestJS
│   └── web/                 # Aplicação React
├── packages/
│   └── shared/              # Tipos, schemas e utilitários compartilhados
├── .github/
│   └── workflows/           # Pipelines de CI
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

------------------------------------------------------------------------

# 4. Planejamento das Sprints

**Período planejado do MVP:** 18 de dezembro de 2026 a 16 de janeiro de
2027.

  Sprint     Período          Foco
  ---------- ---------------- ----------------------------------------
  Sprint 1   18--24/12/2026   Fundação técnica e visual
  Sprint 2   25--31/12/2026   Contas, autenticação e workspaces
  Sprint 3   01--08/01/2027   Cadastros e operação de pedidos
  Sprint 4   09--16/01/2027   Dashboard, qualidade e publicação beta

------------------------------------------------------------------------

# Sprint 1 --- Fundação do projeto

**Período:** 18 a 24 de dezembro de 2026

### Objetivo

Preparar a estrutura técnica e visual do Ordrly, deixando backend e
frontend executáveis e organizados para receber as funcionalidades do
produto.

### Tarefas

#### 1. Monorepo e ambiente

-   [x] Criar estrutura `apps/api`, `apps/web` e `packages/shared`.
-   [x] Configurar npm workspaces.
-   [x] Configurar scripts principais na raiz.
-   [x] Instalar e validar dependências iniciais.
-   [x] Reconstruir o `package-lock.json` após a migração para npm.
-   [ ] Revisar `.gitignore`.
-   [ ] Conferir estrutura e scripts de cada workspace.

#### 2. Backend --- NestJS

-   [x] Criar estrutura inicial da API NestJS.
-   [x] Configurar `main.ts` e `AppModule`.
-   [x] Ajustar TypeScript para uma versão compatível com o Nest CLI.
-   [x] Ajustar `tsconfig.json` para TypeScript 6.
-   [x] Confirmar que a API inicia em `http://localhost:3000`.
-   [x] Criar endpoint `GET /health`.
-   [ ] Padronizar resposta e tratamento básico de erros.
-   [ ] Confirmar build de produção.

#### 3. Frontend --- React

-   [ ] Criar ou validar aplicação React com Vite e TypeScript.
-   [ ] Configurar Tailwind CSS.
-   [ ] Organizar pastas de páginas, componentes, hooks e serviços.
-   [ ] Criar layout inicial responsivo.
-   [ ] Preparar configuração de ambiente para URL da API.

#### 4. Identidade visual e UI Kit

-   [ ] Aplicar identidade visual do Ordrly.
-   [ ] Definir cores, tipografia, espaçamentos e bordas.
-   [ ] Criar componentes básicos: botão, input, card, badge e elementos
    de navegação.
-   [ ] Garantir consistência visual em desktop e mobile.

**Direção visual:** azul pastel e branco, tons de azul para ações e
destaques, fundo azul muito claro, superfícies arredondadas e aparência
limpa de SaaS.

#### 5. Integração e qualidade

-   [ ] Fazer o frontend consultar o endpoint de health da API.
-   [ ] Configurar scripts de desenvolvimento e build na raiz.
-   [ ] Configurar workflow inicial do GitHub Actions.
-   [ ] Validar build dos workspaces.
-   [ ] Atualizar documentação de execução local.

### Critérios de conclusão

-   [ ] `npm install` funciona na raiz sem erros.
-   [ ] API inicia em `http://localhost:3000`.
-   [ ] `GET /health` retorna status saudável em JSON.
-   [ ] Frontend inicia localmente e apresenta o layout inicial.
-   [ ] Frontend consegue consultar a API.
-   [ ] Build dos projetos conclui sem erros.
-   [ ] Repositório está versionado e possui CI inicial.

### Entrega da Sprint

Uma base monorepo organizada, API e frontend executáveis, identidade
visual inicial e automação básica de validação.

------------------------------------------------------------------------

# Sprint 2 --- Contas, autenticação e workspaces

**Período:** 25 a 31 de dezembro de 2026

### Objetivo

Implementar a estrutura de usuários e empresas, autenticação e
isolamento dos dados por espaço de trabalho.

### Tarefas

#### 1. Banco de dados e Prisma

-   [ ] Configurar PostgreSQL para desenvolvimento.
-   [ ] Configurar Prisma na API.
-   [ ] Criar schema inicial e conexão com o banco.
-   [ ] Criar migrations iniciais.
-   [ ] Definir entidades de usuário, workspace e associação
    usuário-workspace.

#### 2. Autenticação

-   [ ] Criar fluxo de cadastro.
-   [ ] Criar fluxo de login.
-   [ ] Implementar hash seguro de senhas.
-   [ ] Implementar autenticação com JWT.
-   [ ] Criar estratégia/guard para proteger rotas.
-   [ ] Validar dados recebidos nas rotas de autenticação.

#### 3. Workspaces e isolamento

-   [ ] Criar workspace durante o onboarding.
-   [ ] Associar usuário ao workspace.
-   [ ] Definir papéis e permissões iniciais.
-   [ ] Garantir que consultas e alterações respeitem o workspace
    autenticado.
-   [ ] Criar testes para impedir acesso cruzado entre workspaces.

#### 4. Onboarding e configurações

-   [ ] Criar telas de entrada e configuração inicial.
-   [ ] Permitir informar nome e dados básicos do negócio.
-   [ ] Definir configurações iniciais do workspace.
-   [ ] Preparar estrutura para modelos/templates de operação.

### Critérios de conclusão

-   [ ] Usuário consegue criar uma conta e entrar.
-   [ ] Senhas não são armazenadas em texto puro.
-   [ ] Rotas privadas exigem autenticação.
-   [ ] Usuário consegue criar ou acessar seu workspace.
-   [ ] Dados de workspaces diferentes ficam isolados.
-   [ ] Testes cobrem autenticação e isolamento básico.

### Entrega da Sprint

Usuários conseguem acessar o Ordrly com segurança e configurar seu
espaço de trabalho, com isolamento inicial entre empresas.

------------------------------------------------------------------------

# Sprint 3 --- Cadastros e operação de pedidos

**Período:** 1 a 8 de janeiro de 2027

### Objetivo

Construir o núcleo operacional do Ordrly: clientes, produtos e pedidos,
incluindo preços, entrega, etapas e pagamentos.

### Tarefas

#### 1. Clientes

-   [ ] Criar modelo e migration de clientes.
-   [ ] Implementar criação, listagem, consulta, edição e exclusão
    lógica, se aplicável.
-   [ ] Criar telas de listagem e formulário.
-   [ ] Implementar busca e validação dos dados.

#### 2. Produtos e categorias

-   [ ] Criar modelo de produtos.
-   [ ] Criar modelo de categorias.
-   [ ] Implementar operações de cadastro e manutenção.
-   [ ] Definir preço, descrição, disponibilidade e status.
-   [ ] Criar telas de produtos e categorias.
-   [ ] Garantir isolamento por workspace.

#### 3. Pedidos

-   [ ] Definir modelo de pedido e itens do pedido.
-   [ ] Implementar criação de pedidos.
-   [ ] Associar pedido a cliente e produtos.
-   [ ] Registrar quantidade, preço aplicado e subtotal dos itens.
-   [ ] Calcular totais no backend.
-   [ ] Implementar listagem, detalhes e edição conforme regras.
-   [ ] Criar filtros por período, cliente e status.

#### 4. Fluxo e regras de operação

-   [ ] Definir etapas/status iniciais dos pedidos.
-   [ ] Preparar configuração das etapas por workspace.
-   [ ] Validar transições permitidas entre etapas.
-   [ ] Registrar histórico das mudanças de status.
-   [ ] Evitar inconsistências nos valores e itens do pedido.

#### 5. Entrega e pagamentos

-   [ ] Registrar modalidade e informações de entrega.
-   [ ] Registrar situação do pagamento.
-   [ ] Permitir informar método, valor e data do pagamento.
-   [ ] Definir regras para pagamentos parciais, se incluídos no escopo.
-   [ ] Exibir informações de entrega e pagamento nos detalhes do
    pedido.

### Critérios de conclusão

-   [ ] Usuário consegue cadastrar e consultar clientes.
-   [ ] Usuário consegue cadastrar produtos e categorias.
-   [ ] Usuário consegue criar e acompanhar pedidos.
-   [ ] Totais são calculados e validados no backend.
-   [ ] Pedidos possuem etapas e histórico.
-   [ ] Entrega e pagamento podem ser registrados.
-   [ ] Todas as operações respeitam o workspace.
-   [ ] Fluxos principais possuem testes.

### Entrega da Sprint

O usuário consegue executar o fluxo operacional principal: cadastrar
clientes e produtos, criar pedidos e acompanhar sua evolução.

------------------------------------------------------------------------

# Sprint 4 --- Dashboard, qualidade e beta

**Período:** 9 a 16 de janeiro de 2027

### Objetivo

Consolidar a experiência do produto, disponibilizar indicadores,
melhorar a qualidade técnica e preparar uma versão beta para validação.

### Tarefas

#### 1. Dashboard

-   [ ] Criar endpoint de indicadores.
-   [ ] Exibir quantidade de pedidos por período.
-   [ ] Exibir pedidos por status.
-   [ ] Exibir faturamento conforme critérios definidos.
-   [ ] Exibir resumo de pagamentos pendentes.
-   [ ] Criar gráficos e cards de indicadores.
-   [ ] Garantir que os indicadores respeitem o workspace.

#### 2. Financeiro e exportação

-   [ ] Criar visão financeira básica.
-   [ ] Consolidar valores recebidos e pendentes.
-   [ ] Definir filtros por período.
-   [ ] Implementar exportação CSV de dados relevantes.
-   [ ] Validar consistência entre pedidos e indicadores financeiros.

#### 3. Responsividade e experiência

-   [ ] Revisar telas em desktop, tablet e mobile.
-   [ ] Ajustar navegação mobile.
-   [ ] Melhorar estados de carregamento, vazio e erro.
-   [ ] Revisar mensagens de validação e feedback.
-   [ ] Conferir acessibilidade básica e consistência visual.

#### 4. Testes e segurança

-   [ ] Ampliar testes unitários e de integração.
-   [ ] Testar fluxos principais de ponta a ponta.
-   [ ] Revisar autenticação e autorização.
-   [ ] Revisar isolamento entre workspaces.
-   [ ] Validar entradas e erros da API.
-   [ ] Revisar dependências e vulnerabilidades.
-   [ ] Corrigir problemas críticos encontrados.

#### 5. Deploy e beta

-   [ ] Preparar variáveis de ambiente de produção.
-   [ ] Configurar banco de dados de produção.
-   [ ] Publicar API.
-   [ ] Publicar frontend.
-   [ ] Configurar domínio, se disponível.
-   [ ] Executar smoke tests no ambiente publicado.
-   [ ] Preparar dados e instruções para usuários beta.
-   [ ] Registrar feedback e problemas encontrados.

### Critérios de conclusão

-   [ ] Dashboard apresenta indicadores coerentes.
-   [ ] Visão financeira e exportação CSV funcionam.
-   [ ] Fluxos principais funcionam em telas menores.
-   [ ] Testes essenciais passam.
-   [ ] Não existem falhas críticas conhecidas de autenticação ou
    isolamento.
-   [ ] Frontend e API estão publicados em ambiente beta.
-   [ ] Usuário consegue executar o fluxo principal no ambiente
    publicado.

### Entrega da Sprint

Uma versão beta do Ordrly publicada, com operação principal, indicadores
básicos e qualidade suficiente para receber feedback real.

------------------------------------------------------------------------

## 5. Rotina de desenvolvimento

Para manter o projeto sustentável e favorecer o aprendizado:

-   Reservar de **1 a 2 horas por dia**, conforme disponibilidade.
-   Trabalhar em uma tarefa pequena por vez.
-   Entender o motivo de cada arquivo, dependência e configuração.
-   Executar e validar cada etapa antes de avançar.
-   Fazer commits pequenos e com mensagens claras.
-   Registrar decisões técnicas e problemas encontrados.
-   Não avançar uma tarefa com erros pendentes sem entender sua causa.

### Fluxo sugerido para cada tarefa

1.  Entender o objetivo e o critério de conclusão.
2.  Identificar arquivos que serão criados ou alterados.
3.  Implementar a menor parte funcional.
4.  Executar testes ou validações.
5.  Revisar o resultado.
6.  Registrar a conclusão e realizar commit.

------------------------------------------------------------------------

## 6. Comandos úteis

Executar os projetos em conjunto:

``` bash
npm run dev
```

Executar somente a API:

``` bash
npm run dev --workspace=@ordrly/api
```

Executar somente o frontend:

``` bash
npm run dev --workspace=@ordrly/web
```

Validar dependências:

``` bash
npm ls --depth=0
```

Executar build dos workspaces:

``` bash
npm run build
```

Executar testes dos workspaces:

``` bash
npm test
```

> Os comandos dependem dos scripts definidos em cada `package.json`.
> Antes de considerar uma validação concluída, confirme que o script
> correspondente está configurado.

------------------------------------------------------------------------

## 7. Registro de progresso

Use esta seção para atualizar o andamento durante o desenvolvimento.

  -----------------------------------------------------------------------------
  Data           Sprint         Atividade       Status         Observações
  -------------- -------------- --------------- -------------- ----------------
  17/12/2026     Preparação     Monorepo e npm  Concluído      Workspaces
                                workspaces                     reconhecidos

  17/12/2026     Preparação     Instalação de   Concluído      Lockfile
                                dependências                   reconstruído

  17/12/2026     Sprint 1       Inicialização   Concluído      NestJS
                                da API                         executando em
                                                               localhost:3000

  17/12/2026     Sprint 1       Endpoint        Pendente       Próxima
                                `GET /health`                  atividade
  -----------------------------------------------------------------------------

------------------------------------------------------------------------

## 8. Definição de pronto (Definition of Done)

Uma tarefa só deve ser marcada como concluída quando:

-   O comportamento esperado foi implementado.
-   O código está organizado e segue os padrões do projeto.
-   A validação ou teste correspondente foi executado.
-   Não há erros conhecidos relacionados à tarefa.
-   A documentação foi atualizada quando necessário.
-   As alterações foram revisadas e versionadas no Git.

------------------------------------------------------------------------

## 9. Escopo e próximos passos

O foco deste planejamento é entregar um MVP funcional, sem tentar
construir todas as possibilidades do produto na primeira versão.

Funcionalidades avançadas --- como integrações externas, automações
complexas, permissões detalhadas, múltiplos canais de venda e relatórios
avançados --- devem ser avaliadas após a validação do MVP.

**Próxima atividade registrada:** criar e testar o endpoint
`GET /health` na API NestJS.

------------------------------------------------------------------------

*Planejamento inicial do Ordrly --- atualizado em 17 de dezembro de
2026.*
