---
title: Índices em bancos de dados
description: Como índices ajudam a localizar linhas e quais custos trazem.
status: seed
tags: [sql, desempenho, fundamentos]
createdAt: 2026-12-11
---

Um índice mantém uma estrutura auxiliar para encontrar registros sem percorrer a tabela inteira. Ele pode acelerar leituras seletivas, mas ocupa espaço e torna escritas um pouco mais caras.

## Quando avaliar um índice

Observe consultas reais, seus filtros e planos de execução antes de adicionar índices. Índices em colunas de alta cardinalidade tendem a ser mais úteis em buscas seletivas.

> [!TIP]
> Meça a consulta antes e depois da mudança com o mesmo conjunto de dados.

## Árvore de decisão

```mermaid
flowchart TD
  A[Consulta lenta] --> B{Filtro seletivo?}
  B -- Sim --> C[Avaliar índice]
  B -- Não --> D[Rever consulta e modelo]
```
