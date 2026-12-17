---
title: Representações vetoriais
description: Uma primeira nota sobre embeddings e similaridade semântica.
status: seed
tags: [ia, dados, vetores]
createdAt: 2026-12-05
---

Um embedding representa uma entrada como uma sequência de números. Em espaços aprendidos, distâncias entre vetores podem capturar similaridade útil para uma tarefa.

## Similaridade do cosseno

Para vetores não nulos $a$ e $b$, a similaridade do cosseno é:

$$
\cos(\theta) = \frac{a \cdot b}{\|a\|\,\|b\|}
$$

O resultado não substitui uma avaliação com exemplos representativos.

> [!DANGER]
> Proximidade vetorial não garante que duas frases tenham o mesmo significado em todos os contextos.
