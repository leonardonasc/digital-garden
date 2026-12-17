---
title: "Git — Comandos e correção do histórico de commits"
description: "Referência prática para consultar commits, criar backups, corrigir o histórico, desfazer commits e publicar branches."
status: growing
tags: [git, github, versionamento, commits, branches]
createdAt: 2026-12-15
---

## Objetivo

Registrar os comandos utilizados para corrigir o histórico de commits de um projeto e reunir operações úteis para o dia a dia com Git.

O exemplo original foi a reorganização dos commits da funcionalidade `completedAt` do projeto Propeller. Os hashes e nomes de branches abaixo são exemplos daquele contexto e devem ser substituídos pelos valores do projeto em uso.

## 1. Consultar o histórico

### Histórico resumido

```bash
git log --oneline --decorate -10
```

Exibe os últimos dez commits em formato resumido, incluindo os hashes, as mensagens e as referências de branches e tags.

```bash
git log --oneline
```

Exibe o histórico resumido sem limitar a quantidade de commits.

### Histórico de movimentações locais

```bash
git reflog -10
```

Mostra os últimos dez registros de movimentação do `HEAD` local, como commits, resets, trocas de branch e operações que alteraram a referência. É útil para localizar commits que deixaram de aparecer no histórico normal.

### Comparar dois commits

```bash
git diff 5bfd194..ea6f92b --stat
```

Compara o conteúdo dos dois commits e exibe um resumo dos arquivos alterados e da quantidade de linhas adicionadas e removidas.

Para visualizar as alterações completas, retire `--stat`:

```bash
git diff 5bfd194..ea6f92b
```

### Inspecionar commits específicos

```bash
git show --stat 108e732
git show --stat 63b1fa6
```

Exibe os metadados e um resumo das alterações de cada commit. Permite conferir se as mudanças esperadas estão presentes antes de reorganizar o histórico.

## 2. Criar uma branch de backup

Antes de reescrever o histórico, confira a branch atual e o estado dos arquivos:

```bash
git branch --show-current
git status
```

Crie uma referência de backup apontando para o commit atual:

```bash
git branch backup/completedAt-before-cleanup
```

A branch é criada localmente, sem trocar de branch. Ela preserva o acesso aos commits anteriores mesmo após um reset da branch original.

> A branch de backup não salva alterações ainda não commitadas. Confira o `git status` e preserve qualquer trabalho pendente antes de continuar.

Para consultar o histórico salvo:

```bash
git log --oneline backup/completedAt-before-cleanup
```

## 3. Unificar commits utilizando reset --soft

```bash
git reset --soft 5bfd194
```

Move a branch atual para o commit indicado, mantendo o índice (stage) e os arquivos de trabalho intactos. Se o repositório estiver limpo antes do reset, as alterações dos commits posteriores ficam preparadas para um novo commit.

Confira as alterações preparadas:

```bash
git status
git diff --cached --stat
```

Crie um novo commit reunindo essas alterações:

```bash
git commit -m "feat(completedAt): adiciona a data em que uma task foi concluída"
```

Esse processo permite consolidar vários commits consecutivos em um único commit. O histórico é reescrito, mas o conteúdo dos arquivos de trabalho não é removido pelo reset soft.

## 4. Atualizar o histórico remoto

Caso os commits substituídos já tenham sido publicados, um push normal poderá ser rejeitado por não ser fast-forward.

Antes de atualizar o remoto, confirme se a branch está correta e se não há commits de outras pessoas que precisam ser preservados:

```bash
git fetch origin
git log --oneline --left-right HEAD...origin/main
```

Após conferir as diferenças e confirmar que a reescrita é intencional:

```bash
git push --force-with-lease origin main
```

O `--force-with-lease` permite atualizar uma branch remota com um histórico reescrito, verificando se a referência remota corresponde à expectativa local. É mais seguro do que `--force`, mas não substitui a revisão das alterações remotas nem a coordenação com outras pessoas.

> Evite reescrever o histórico de branches compartilhadas, especialmente `main`. Uma branch protegida também pode impedir esse tipo de push. Se houver mudanças remotas inesperadas, não force a atualização.

Confira o resultado:

```bash
git log --oneline --decorate -5
git status
```

## 5. Corrigir a mensagem do último commit

```bash
git commit --amend -m "nova mensagem"
```

Substitui o último commit por outro com a mensagem informada. Se houver alterações no stage, elas também serão incluídas. O hash do commit é alterado.

Para corrigir somente a mensagem, verifique antes que não existam mudanças preparadas para commit.

Se o commit ainda não foi publicado, basta continuar usando o Git normalmente. Se já foi publicado, a atualização do remoto poderá exigir `git push --force-with-lease`, observados os cuidados da seção anterior.

### Adicionar um arquivo esquecido ao último commit

Quando uma alteração pertence ao último commit, mas ficou de fora, é possível incorporá-la sem criar um commit adicional.

Exemplo: após registrar a tela de login, percebe-se que o arquivo CSS não foi incluído.

```bash
git add login.css
git commit --amend --no-edit
```

- `git add login.css`: prepara o arquivo esquecido para commit.
- `--amend`: substitui o último commit, incluindo as alterações preparadas no stage.
- `--no-edit`: mantém a mensagem original do commit, sem abrir o editor.

Antes de executar o amend, confira o que será incluído com `git diff --cached`. Depois, utilize `git show --stat HEAD` para verificar o resultado.

O histórico continua com um único commit para a funcionalidade, mas seu hash muda. Prefira utilizar esse procedimento antes do push. Se o commit já foi publicado em uma branch compartilhada, evite reescrevê-lo; consulte a seção sobre atualização do histórico remoto para os cuidados necessários.

> Exemplo adaptado do material visual sobre boas práticas de Git, de Iuri Silva.

## 6. Desfazer o último commit

### Manter as alterações fora do stage

```bash
git reset HEAD~1
```

Equivale, por padrão, a:

```bash
git reset --mixed HEAD~1
```

Move a branch atual para o commit pai do `HEAD`, desfazendo o último commit. Os arquivos de trabalho permanecem como estão, mas o índice é redefinido para o commit anterior. As alterações ficam disponíveis para edição e podem ser adicionadas novamente com `git add`. Arquivos adicionados apenas no commit desfeito podem aparecer como não rastreados.

### Manter as alterações no stage

```bash
git reset --soft HEAD~1
```

Desfaz o último commit sem modificar o índice nem os arquivos de trabalho. Se o repositório estava limpo, as alterações continuam preparadas para um novo commit.

### Desfazer um commit publicado sem reescrever o histórico

```bash
git revert HEAD
```

Cria um novo commit que desfaz as alterações do último commit. É geralmente a opção preferível em branches compartilhadas. O exemplo pressupõe um commit comum, não um commit de merge.

| Comando | Histórico | Alterações locais |
|---|---|---|
| `git reset HEAD~1` | Reescrito | Mantidas fora do stage |
| `git reset --soft HEAD~1` | Reescrito | Índice preservado |
| `git revert HEAD` | Preservado | Novo commit com alterações inversas |

Os exemplos de reset pressupõem que existe um commit pai. Confira o estado do repositório antes de executá-los.

## 7. Criar, commitar e publicar uma feature branch

### Criar uma branch para a funcionalidade

```bash
git switch -c feature/auth
```

Cria a branch `feature/auth` a partir do commit atual e muda para ela. Antes disso, confira se está na branch de origem desejada e se ela está atualizada.

### Preparar e registrar as alterações

```bash
git status
git add .
git diff --cached
git commit -m "feat(auth): adiciona autenticação"
```

- `git status`: mostra o estado do repositório.
- `git add .`: prepara alterações dentro do diretório atual; execute na raiz do projeto para abranger todo o repositório. Revise os arquivos e prefira adicionar caminhos específicos quando necessário.
- `git diff --cached`: permite conferir exatamente o que será commitado.
- `git commit -m`: cria o commit local com a mensagem indicada.

### Publicar a branch no GitHub

```bash
git push -u origin feature/auth
```

Envia os commits locais da branch `feature/auth` ao remoto `origin` e configura o upstream (`-u`, abreviação de `--set-upstream`). O comando pressupõe que o remoto já está configurado.

Após o primeiro push bem-sucedido e com a branch atual corretamente configurada, normalmente basta executar:

```bash
git push
```

> `git push` não cria commits. Ele publica commits já existentes. O comando responsável por registrar um commit é `git commit`.

## 8. Sequência utilizada para corrigir o histórico

A sequência abaixo reproduz o procedimento original de referência. Não deve ser executada automaticamente em outro projeto: confira os hashes, a branch, o estado dos arquivos e as alterações remotas antes de realizar operações que reescrevem o histórico.

```bash
git log --oneline --decorate -10
git reflog -10
git diff 5bfd194..ea6f92b --stat
git show --stat 108e732
git show --stat 63b1fa6
git branch backup/completedAt-before-cleanup
git reset --soft 5bfd194
git status
git commit -m "feat(completedAt): adiciona a data em que uma task foi concluída"
git push --force-with-lease origin main
git log --oneline --decorate -5
```

## 9. Referência rápida

| Comando | Finalidade |
|---|---|
| `git status` | Conferir alterações e arquivos no stage |
| `git log --oneline` | Consultar commits |
| `git reflog -10` | Localizar referências anteriores do HEAD |
| `git diff A..B --stat` | Comparar dois commits |
| `git show --stat HASH` | Inspecionar um commit |
| `git branch backup/nome` | Criar uma branch de backup |
| `git switch -c feature/auth` | Criar e acessar uma feature branch |
| `git commit --amend -m "mensagem"` | Substituir o último commit |
| `git commit --amend --no-edit` | Incluir alterações no último commit mantendo a mensagem |
| `git reset HEAD~1` | Desfazer o último commit e retirar alterações do stage |
| `git reset --soft HEAD~1` | Desfazer o último commit preservando o stage |
| `git revert HEAD` | Desfazer um commit criando outro |
| `git push -u origin feature/auth` | Publicar uma feature branch e configurar upstream |
| `git push --force-with-lease` | Atualizar o remoto após reescrever o histórico |

## Referências

- [Git log](https://git-scm.com/docs/git-log)
- [Git reflog](https://git-scm.com/docs/git-reflog)
- [Git reset](https://git-scm.com/docs/git-reset)
- [Git revert](https://git-scm.com/docs/git-revert)
- [Git commit](https://git-scm.com/docs/git-commit)
- [Git push](https://git-scm.com/docs/git-push)
