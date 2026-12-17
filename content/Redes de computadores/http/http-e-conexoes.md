---
title: HTTP e conexões
description: Conceitos essenciais para seguir uma requisição entre cliente e servidor.
status: seed
tags: [http, rede, web]
createdAt: 2026-12-12
---

HTTP define uma troca de mensagens entre cliente e servidor. Métodos descrevem a intenção; códigos de status comunicam o resultado.

## Exemplo de resposta

```http title="Resposta HTTP" {2}
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8
Cache-Control: no-store
```

O cabeçalho `Content-Type` informa como interpretar o corpo.

> [!INFO]
> HTTPS protege a comunicação com TLS; HTTP descreve a semântica das mensagens.
