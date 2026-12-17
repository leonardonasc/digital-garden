# Digital Garden

Uma biblioteca local de estudos técnicos feita com Astro. Cada anotação é um arquivo Markdown em `content/`; categorias e subcategorias vêm das pastas. Não há banco de dados, conta, servidor externo, fonte remota ou editor integrado.

## Requisitos

- Windows 10/11
- [Bun](https://bun.sh/) instalado e disponível no `PATH`
- Navegador moderno

O servidor escuta exclusivamente em `127.0.0.1`. Depois que as dependências forem instaladas, desenvolvimento, busca, renderização e build funcionam sem internet.

## Instalar e executar

No terminal, dentro da pasta do projeto:

```powershell
$env:ASTRO_TELEMETRY_DISABLED = "1"
bun install
bun run dev
```

Abra <http://127.0.0.1:4321>. Os comandos `dev` e `preview` já fixam o endereço de loopback. Para revisar a tipagem e gerar a versão estática:

```powershell
$env:ASTRO_TELEMETRY_DISABLED = "1"
bun run check
bun run build
```

A saída do build fica em `dist/`. Para iniciar no Windows pelo Explorador de Arquivos, dê dois cliques em `iniciar.bat`. Ele valida o Bun, instala as dependências se necessário, inicia o servidor local em uma janela e abre o navegador quando a página responder.

## Criar notas e categorias

Crie um arquivo `.md` dentro de `content/`. O nome da pasta vira a categoria; qualquer nível adicional vira subcategoria. Nenhum registro no código é necessário.

```text
content/
  Frontend/
    acessibilidade.md
    CSS/
      layout-responsivo.md
```

Cada nota começa com frontmatter YAML:

```yaml
---
title: Layout responsivo
description: Técnicas para interfaces que se adaptam ao espaço disponível.
status: growing
tags: [css, acessibilidade]
createdAt: 2026-12-14
updatedAt: 2026-12-14
---

O conteúdo da nota começa aqui.
```

`title` e `createdAt` são obrigatórios. `description`, `tags` e `updatedAt` são opcionais. `status` pode ser `seed` (Semente), `growing` (Crescendo) ou `evergreen` (Consolidado); se omitido, começa como `seed`. Datas usam o formato ISO `AAAA-MM-DD`. Os valores abaixo de `content/` são a fonte de verdade e não são alterados pela aplicação.

Use nomes de pastas simples, como `Frontend/CSS`, para gerar endereços fáceis de compartilhar. Espaços, acentos e subpastas também são reconhecidos.

## Recursos de Markdown

GFM está habilitado. Títulos criam âncoras automáticas; o sumário lateral acompanha a seção visível. A busca local encontra título, descrição, tags e conteúdo. A página “Todas as anotações” filtra por categoria, status e tag.

### Texto, listas e links

```md
# Título
**negrito**, *itálico*, ~~tachado~~, `código`

- Item
  - Subitem
1. Etapa um
2. Etapa dois
- [x] Feito
- [ ] Pendente

[Site externo](https://example.com)
[Outra nota](../Backend/apis-locais.md)
[Uma seção](#titulo)
```

Links relativos para arquivos `.md` são convertidos em rotas de anotação. Imagens/GIFs locais podem ser guardados ao lado da nota ou em uma pasta dentro de `content/`:

```md
![Descrição acessível](./imagens/exemplo.png)
```

### Tabelas

```md
| Conceito | Uso |
| --- | --- |
| Markdown | Escrever notas |
| GFM | Checklists e tabelas |
```

### Código

Especifique a linguagem na cerca. Expressive Code adiciona syntax highlighting, botão para copiar, nome opcional do arquivo e numeração de linhas.

````md
```ts title="exemplo.ts" showLineNumbers {2-3}
const nome = "Ana";
console.log(nome);
console.log("Olá");
```
````

`title="arquivo.ext"` apresenta o nome, `showLineNumbers` exibe numeração e `{2-3}` destaca as linhas 2 a 3. O marcador de linha pode ser usado sozinho.

### Mermaid

````md
```mermaid
flowchart LR
  Nota --> Link --> OutraNota
```
````

O Mermaid está empacotado localmente e usa cores do tema atual.

### Fórmulas matemáticas

Use `$...$` para fórmula em linha e `$$...$$` para bloco:

```md
O teorema de Pitágoras: $a^2 + b^2 = c^2$.

$$
\sum_{i=1}^{n} i = \frac{n(n+1)}{2}
$$
```

### Callouts

Comece uma citação com um destes marcadores, em caixa alta. O texto restante vira o conteúdo do bloco.

```md
> [!NOTE]
> Uma observação.

> [!INFO]
> Contexto útil.

> [!TIP]
> Uma sugestão.

> [!WARNING]
> Um alerta.

> [!DANGER]
> Um risco importante.
```

## Temas e interface

O tema claro/escuro fica salvo no navegador atual. A interface ajusta navegação, blocos de código e diagramas. No celular, a navegação abre pelo botão no topo; no desktop, o sumário da nota aparece à direita. Nenhum recurso é carregado por CDN.

## Versionar em repositório privado

O repositório inclui `.gitignore` para dependências, saída compilada e arquivos temporários. Para versionar notas em um repositório privado:

```powershell
git init
git add .
git commit -m "Inicia Digital Garden"
git remote add origin <URL-do-repositorio-privado>
git push -u origin main
```

Guarde o repositório privado na sua conta, revise as anotações antes de publicar alterações e não coloque segredos em arquivos Markdown. A aplicação não configura nem acessa remotos Git automaticamente.
