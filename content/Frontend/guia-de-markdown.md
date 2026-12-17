---
title: Guia de Markdown
description: Demonstração dos recursos de escrita suportados pelo Digital Garden.
status: evergreen
tags: [markdown, documentação, guia]
createdAt: 2026-12-08
updatedAt: 2026-12-13
---

Esta anotação demonstra a sintaxe disponível para suas notas. Os arquivos originais ficam em `content/` e o conteúdo é compilado localmente.

## Texto, listas e links

Use **negrito**, *itálico*, ~~tachado~~ e `código inline`. Links externos podem usar a sintaxe [Markdown](https://commonmark.org/help/). Links entre notas aceitam caminhos relativos, como [controle de versão](../Fundamentos%20de%20computa%C3%A7%C3%A3o/Git/controle-de-versao.md).

Uma lista:

- Primeiro item
- Segundo item
  - Item aninhado

Uma lista ordenada:

1. Escreva uma ideia.
2. Acrescente contexto.
3. Conecte à nota relacionada.

Checklist:

- [x] Criar a anotação
- [ ] Revisar os exemplos

## Tabelas

| Recurso | Sintaxe | Resultado |
| --- | --- | --- |
| Título | `## Texto` | Seção com âncora |
| Código | Três crases | Bloco destacado |
| Imagem | `![descrição](arquivo.svg)` | Imagem local |

## Blocos de código

Adicione a linguagem após as crases. Expressive Code colore a sintaxe, inclui botão de cópia e aceita título, números e realce de linhas.

```ts title="saudacao.ts" showLineNumbers {2}
type Pessoa = { nome: string };
const autora: Pessoa = { nome: 'Leonardo' };
console.log(`Olá, ${autora.nome}!`);
```

`{2}` destaca a linha 2. `showLineNumbers` liga a numeração e `title="arquivo.ext"` mostra o nome do arquivo. O botão de cópia acompanha cada bloco.

## Callouts

Inicie um bloco de citação com um marcador em caixa alta:

> [!NOTE]
> Uma observação relacionada ao tópico.

> [!INFO]
> Um contexto útil para continuar.

> [!TIP]
> Uma sugestão prática.

> [!WARNING]
> Uma condição que merece cuidado.

> [!DANGER]
> Uma ação que pode causar perda ou dano.

## Diagramas Mermaid

Use uma cerca `mermaid`. O diagrama é renderizado localmente e acompanha o tema escolhido.

```mermaid
flowchart LR
  Nota --> Link
  Link --> OutraNota
```

## Fórmulas matemáticas

Com `$...$` escreva uma fórmula em linha, como $a^2 + b^2 = c^2$.

Com `$$...$$` centralize uma expressão:

$$
\sum_{i=1}^{n} i = \frac{n(n+1)}{2}
$$

## Imagens locais

Imagens ficam junto às notas ou em uma subpasta dentro de `content/`. Os caminhos relativos funcionam sem upload:

![Diagrama local mostrando uma ideia conectada a uma nota](./imagens/ideia-local.svg)

O texto alternativo descreve a imagem para leitores de tela.

## Âncoras e sumário

Os títulos geram âncoras automaticamente. O sumário à direita destaca o título visível; clique nele para navegar até a seção. Um link direto para esta seção: [âncoras](#ancoras-e-sumario).

## Referência

- GFM adiciona tabelas, checklists, tachado e outras extensões comuns.
- Todas as transformações acontecem no build ou no navegador local.
- O guia também serve como verificação rápida dos recursos da interface.
