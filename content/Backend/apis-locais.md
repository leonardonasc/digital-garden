---
title: Princípios de APIs locais
description: Interfaces pequenas e previsíveis entre partes de um sistema.
status: growing
tags: [api, arquitetura, backend]
createdAt: 2026-12-07
---

Uma API descreve o contrato entre quem oferece uma capacidade e quem a consome. Mantenha o contrato pequeno e explícito.

## Um contrato legível

```ts title="notes.ts" showLineNumbers
type NoteSummary = {
  title: string;
  href: string;
};
```

## Segurança local

Um serviço que deve ser local deve escutar em `127.0.0.1`, evitando aceitar conexões de outras interfaces da máquina.

> [!WARNING]
> `0.0.0.0` publica a porta em todas as interfaces de rede disponíveis.
