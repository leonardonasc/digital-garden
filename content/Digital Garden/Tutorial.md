---
title: Como usar o Digital Garden
description: Guia de consulta para criar, organizar, atualizar e salvar anotações.
status: evergreen
tags: [digital-garden, guia, documentacao]
createdAt: 2026-12-15
---

## Iniciar a aplicação

Na raiz do projeto, execute o arquivo `iniciar.bat` com dois cliques.

O Digital Garden estará disponível em [http://127.0.0.1:4321](http://127.0.0.1:4321).

Também é possível iniciar pelo terminal:

```powershell
bun run dev
```

Mantenha o terminal aberto durante o uso. Para encerrar o servidor, pressione `Ctrl + C`.

## Criar uma anotação

1. Abra a pasta do projeto no VS Code.
2. Acesse a pasta `content/`.
3. Escolha a categoria desejada ou crie uma nova pasta.
4. Crie um arquivo com a extensão `.md`, utilizando um nome em minúsculas, sem acentos e com hífens no lugar de espaços.
5. Preencha os metadados no início do arquivo e escreva o conteúdo abaixo deles.
6. Salve o arquivo. Com o servidor rodando, a anotação deverá aparecer automaticamente na aplicação.

Exemplo de caminho: `content/backend/redis.md`.

### Modelo de anotação

Copie o modelo abaixo e substitua os valores de exemplo:

```markdown
---
title: Redis
description: Anotações sobre Redis e suas aplicações.
status: seed
tags: [redis, backend, cache]
createdAt: 2026-12-15
---

## Introdução

Conteúdo da anotação.

## Exemplos

Exemplos práticos.

## Referências

Links e materiais de estudo.
```

As seções do conteúdo são livres. O título principal da página é definido pelo campo `title`.

## Metadados

| Campo | Finalidade |
| --- | --- |
| `title` | Título exibido na aplicação. |
| `description` | Resumo da anotação. |
| `status` | Situação do estudo. |
| `tags` | Palavras-chave para busca e filtros. |
| `createdAt` | Data de criação, no formato AAAA-MM-DD. |
| `updatedAt` | Data da última atualização, opcional. |

## Status de estudo

| Valor no arquivo | Exibição na interface |
| --- | --- |
| `seed` | Pendente |
| `growing` | Em estudo |
| `evergreen` | Concluída |

Para alterar o status, edite o campo `status` no arquivo Markdown. Por exemplo:

```yaml
status: evergreen
```

## Organizar categorias

As categorias e subcategorias são identificadas pela estrutura de pastas dentro de `content/`.

```text
content/
├── backend/
│   ├── redis.md
│   └── nodejs/
│       └── event-loop.md
├── banco-de-dados/
│   └── indices.md
└── redes/
    └── http.md
```

Para criar uma categoria ou subcategoria, basta criar a pasta correspondente e adicionar uma anotação. Não é necessário modificar o código da aplicação.

## Atualizar uma anotação

Abra o arquivo `.md` correspondente, altere o conteúdo e atualize a data de modificação, preservando a data original de criação.

```yaml
createdAt: 2026-12-15
updatedAt: 2026-12-16
```

Salve o arquivo para visualizar as alterações.

## Excluir ou mover uma anotação

Para excluir, remova o arquivo `.md` correspondente. Para mudar sua categoria, mova o arquivo para outra pasta dentro de `content/`.

Ao mover ou renomear arquivos, confira se os links de outras anotações continuam válidos.

## Adicionar exemplos de código

Utilize blocos de código com a linguagem indicada após as três crases. O Digital Garden aplica o destaque de sintaxe automaticamente.

````markdown
```typescript
const message = "Hello, world!";
console.log(message);
```
````

Para indicar o nome de um arquivo ou realçar linhas com Expressive Code:

````markdown
```typescript title="example.ts" {2}
const message = "Hello, world!";
console.log(message);
```
````

## Adicionar imagens e diagramas

Armazene imagens locais em `public/images/` e utilize o caminho correspondente na anotação:

```markdown
![Descrição da imagem](/images/exemplo.png)
```

Para diagramas, utilize blocos Mermaid:

````markdown
```mermaid
flowchart LR
    A[Cliente] --> B[API]
    B --> C[Banco de dados]
```
````

## Navegar pela biblioteca

- **Página inicial:** consulte as estatísticas, anotações recentes e categorias.
- **Todas as anotações:** filtre os conteúdos por categoria, status ou tags.
- **Sidebar:** navegue pela hierarquia de pastas e anotações.
- **Busca:** procure conteúdos pelo campo de pesquisa ou pelo atalho `Ctrl + K`.
- **Sumário:** navegue pelas seções de uma anotação aberta.
- **Tema:** alterne entre os modos claro e escuro.

## Salvar alterações no GitHub

Com o repositório privado remoto já configurado, execute na raiz do projeto:

```bash
git status
git add content/
git commit -m "docs: atualiza anotacoes de estudos"
git push
```

O comando `git add content/` inclui as alterações das anotações. Caso também tenha adicionado imagens em `public/images/`, inclua essa pasta no commit.

O GitHub funciona como backup e histórico das alterações. Não é necessário realizar deploy para utilizar o Digital Garden localmente.

## Fluxo de utilização

```text
Estudar → Criar ou editar uma anotação → Salvar
→ Visualizar no Digital Garden → Versionar no GitHub
```

## Solução de problemas

| Problema | O que verificar |
| --- | --- |
| A aplicação não abre | Verifique se o Bun está instalado e se o servidor está rodando. |
| A anotação não aparece | Verifique se o arquivo está em `content/`, possui extensão `.md` e metadados válidos. Atualize a página ou reinicie o servidor. |
| O status não aparece corretamente | Confira se o valor é `seed`, `growing` ou `evergreen`. |
| A imagem não carrega | Confira o caminho e o nome do arquivo. |
| O código não possui destaque | Confira a linguagem informada no bloco de código. |

> Este guia segue a estrutura prevista para o projeto. Consulte o README.md do repositório para confirmar detalhes específicos da implementação.
