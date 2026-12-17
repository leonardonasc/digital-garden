---
title: Builds locais reproduzíveis
description: Passos previsíveis para transformar fontes locais em artefatos estáticos.
status: seed
tags: [build, ferramentas, offline]
createdAt: 2026-12-06
---

Uma etapa de build reproduzível recebe o mesmo código, dependências travadas e configuração para gerar uma saída consistente.

## Sequência mínima

```sh title="Terminal" showLineNumbers
bun install
bun run check
bun run build
```

Depois de instalar as dependências, o build não precisa de acesso à rede.
