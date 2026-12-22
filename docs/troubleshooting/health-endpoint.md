# Troubleshooting — Falha na compilação e mapeamento do endpoint `/health`

**Projeto:** Ordrly  
**Área:** Backend — NestJS / TypeScript  
**Status:** Resolvido

## 1. Descrição do problema

Durante a configuração inicial da API do Ordrly, o servidor NestJS iniciava normalmente em `http://localhost:3000`, porém o endpoint `GET /health` retornava erro HTTP 404.

Resposta apresentada:

```json
{
  "message": "Cannot GET /health",
  "error": "Not Found",
  "statusCode": 404
}
```

O controller `HealthController` estava criado e registrado no `AppModule`, mas a rota não era reconhecida pela aplicação em execução.

## 2. Estrutura envolvida

Arquivos utilizados:

```text
apps/
└── api/
    ├── src/
    │   ├── app.module.ts
    │   ├── health.controller.ts
    │   └── main.ts
    ├── nest-cli.json
    ├── package.json
    └── tsconfig.json
```

O controller estava implementado corretamente:

```typescript
import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      status: 'ok',
      service: 'ordrly-api',
      timestamp: new Date().toISOString(),
    };
  }
}
```

O `HealthController` também estava registrado no `AppModule`.

## 3. Investigação realizada

Foram realizados testes para identificar a origem do problema:

- Verificação do `main.ts`.
- Verificação do `app.module.ts`.
- Verificação do `health.controller.ts`.
- Análise do `nest-cli.json`.
- Análise do `tsconfig.json`.
- Verificação dos processos Node.js em execução.
- Inspeção dos arquivos gerados na pasta `dist`.
- Testes de compilação com o TypeScript diretamente.

Durante a investigação, foi identificado que o Nest CLI não estava gerando os arquivos compilados esperados. A pasta `dist` não existia, mesmo após executar o comando de build.

Também foi identificada uma inconsistência anterior nos caminhos de saída utilizados pelo processo de desenvolvimento, que chegou a tentar executar `dist/src/main` e posteriormente `dist/main`.

## 4. Diagnóstico

O problema estava relacionado ao processo de compilação e à geração dos arquivos JavaScript utilizados pelo Node.js.

O código-fonte TypeScript estava presente e a configuração efetiva do compilador reconhecia os três arquivos da aplicação.

Entretanto, a execução anterior do processo de build pelo Nest CLI não estava produzindo os arquivos esperados.

A compilação direta com TypeScript demonstrou que os arquivos-fonte podiam ser compilados corretamente.

## 5. Solução aplicada

Foi executada a compilação diretamente pelo TypeScript para validar o processo:

```powershell
& .\node_modules\.bin\tsc.cmd -p .\apps\api\tsconfig.json --listEmittedFiles --pretty false
```

O comando gerou os seguintes arquivos:

```text
apps/api/dist/
├── app.module.js
├── app.module.js.map
├── app.module.d.ts
├── health.controller.js
├── health.controller.js.map
├── health.controller.d.ts
├── main.js
├── main.js.map
└── main.d.ts
```

Após essa validação, foi executado novamente o build pelo Nest CLI:

```powershell
npm run build --workspace=@ordrly/api
```

A compilação passou a funcionar e os arquivos necessários foram gerados.

## 6. Validação final

A API foi iniciada com:

```powershell
npm run dev --workspace=@ordrly/api
```

Endpoint testado:

```text
GET http://localhost:3000/health
```

Resposta esperada:

```json
{
  "status": "ok",
  "service": "ordrly-api",
  "timestamp": "2026-12-21T..."
}
```

**Resultado:** endpoint funcionando corretamente.

## 7. Conhecimentos aplicados

Durante a resolução foram trabalhados os seguintes conceitos:

- NestJS: módulos, controllers e decorators.
- TypeScript: compilação e configuração do projeto.
- Node.js: execução dos arquivos JavaScript.
- Build: geração dos arquivos de distribuição.
- HTTP: interpretação de respostas 404 e 200.
- Debugging: análise de processos, caminhos e arquivos compilados.
- PowerShell: inspeção de diretórios, processos e execução de comandos.

## 8. Aprendizado

O principal aprendizado foi compreender que iniciar um servidor não significa necessariamente que todas as rotas estejam registradas corretamente.

O NestJS precisa carregar os módulos e controllers da aplicação. Para isso, o processo de compilação e execução deve estar configurado corretamente.

A investigação também reforçou a importância de validar separadamente o código-fonte, a compilação e a execução da aplicação antes de modificar dependências ou reescrever componentes.

---

**Status da ocorrência:** Resolvida  
**Componente:** Ordrly API  
**Endpoint:** `GET /health`  
**Próxima etapa:** Continuidade da Sprint 1 — configuração do frontend.
