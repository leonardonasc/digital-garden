---
title: "HTTP — Códigos de status"
description: "Guia de referência dos códigos de resposta HTTP, suas categorias, exemplos práticos em APIs REST e tratamento de erros no frontend e backend."
status: growing
tags: [http, redes, api, rest, backend, frontend]
createdAt: 2026-12-15
---

## O que são códigos de status HTTP?

São números de três dígitos enviados nas respostas HTTP para comunicar o resultado de uma requisição. Eles permitem que o cliente identifique se uma operação foi bem-sucedida, se precisa tomar outra ação ou se ocorreu um erro.

Por exemplo, ao solicitar os dados de um usuário, uma API pode responder com `200` se a consulta funcionar ou `404` se o usuário não existir.

```mermaid
sequenceDiagram
    participant C as Cliente
    participant S as Servidor
    C->>S: GET /users/42
    alt Usuário encontrado
        S-->>C: 200 OK + JSON
    else Usuário inexistente
        S-->>C: 404 Not Found
    end
```

## Classes de respostas

O primeiro dígito identifica a classe do código.

| Classe | Significado | Exemplo |
|---|---|---|
| `1xx` | Informação | `100 Continue` |
| `2xx` | Sucesso | `200 OK` |
| `3xx` | Redirecionamento ou uso de cache | `301 Moved Permanently` |
| `4xx` | Erro atribuído à requisição do cliente | `404 Not Found` |
| `5xx` | Falha do servidor ao atender a requisição | `500 Internal Server Error` |

## 1xx — Respostas informativas

Respostas intermediárias, normalmente seguidas de uma resposta final.

| Código | Nome | Quando aparece |
|---|---|---|
| `100` | Continue | O cliente pode continuar enviando o corpo da requisição. |
| `101` | Switching Protocols | O servidor aceita trocar o protocolo da conexão, como em um upgrade HTTP/1.1 para WebSocket. |
| `103` | Early Hints | Permite antecipar o carregamento de recursos antes da resposta final. |

## 2xx — Sucesso

| Código | Nome | Quando utilizar |
|---|---|---|
| `200` | OK | Operação concluída com sucesso; por exemplo, uma consulta que retorna JSON. |
| `201` | Created | Criação bem-sucedida de um recurso, como um usuário ou projeto. |
| `202` | Accepted | Processamento aceito, mas ainda não concluído. |
| `204` | No Content | Operação bem-sucedida sem corpo na resposta. |
| `206` | Partial Content | Envio de parte de um recurso solicitado por intervalo, como um trecho de vídeo. |

## 3xx — Redirecionamento e cache

| Código | Nome | Quando utilizar |
|---|---|---|
| `301` | Moved Permanently | Um recurso passou a ter um endereço permanente diferente. |
| `302` | Found | O endereço alternativo é temporário. |
| `303` | See Other | Instrui o cliente a consultar outro endereço, normalmente com GET, após uma operação. |
| `304` | Not Modified | Em uma consulta condicional, informa que a versão em cache continua válida. |
| `307` | Temporary Redirect | Redirecionamento temporário que preserva o método HTTP e o corpo. |
| `308` | Permanent Redirect | Redirecionamento permanente que preserva o método HTTP e o corpo. |

> **Atenção:** em redirecionamentos `301` e `302`, um cliente pode converter um POST em GET. Use `307` ou `308` quando precisar preservar o método. O `304` não representa uma falha e não contém corpo.

## 4xx — Erros do cliente

| Código | Nome | Exemplo |
|---|---|---|
| `400` | Bad Request | JSON malformado ou requisição inválida. |
| `401` | Unauthorized | Credencial ausente, inválida ou expirada. |
| `403` | Forbidden | Acesso recusado, por exemplo por falta de permissão. |
| `404` | Not Found | O recurso não foi encontrado ou o servidor não deseja revelar sua existência. |
| `405` | Method Not Allowed | O recurso existe, mas não aceita o método utilizado. |
| `408` | Request Timeout | O servidor não recebeu a requisição completa dentro do prazo. |
| `409` | Conflict | A operação conflita com o estado atual, como um e-mail já cadastrado. |
| `410` | Gone | O recurso deixou de estar disponível e isso provavelmente é permanente. |
| `413` | Content Too Large | O corpo enviado excede o limite aceito. |
| `415` | Unsupported Media Type | O formato do conteúdo enviado não é suportado. |
| `422` | Unprocessable Content | O formato é compreendido, mas as instruções contidas não podem ser processadas. |
| `429` | Too Many Requests | O cliente ultrapassou o limite de requisições. |

## 5xx — Erros do servidor

| Código | Nome | Exemplo |
|---|---|---|
| `500` | Internal Server Error | Uma falha inesperada impede a operação. |
| `501` | Not Implemented | O servidor não oferece a funcionalidade necessária para atender a requisição. |
| `502` | Bad Gateway | Um gateway ou proxy recebe uma resposta inválida de outro servidor. |
| `503` | Service Unavailable | Serviço temporariamente indisponível por manutenção ou sobrecarga. |
| `504` | Gateway Timeout | Um gateway ou proxy não recebe a resposta do servidor de origem a tempo. |

## Diferenças que costumam gerar dúvidas

### 200, 201, 202 e 204

- `200`: a operação foi concluída, podendo retornar dados.
- `201`: a operação criou um ou mais recursos. Quando apropriado, informe a URL do recurso criado no cabeçalho `Location`.
- `202`: a operação foi aceita, mas o resultado ainda não está pronto.
- `204`: a operação terminou e não retorna corpo.

### 401 vs. 403

Imagine uma API de gerenciamento de projetos:

- Sem sessão válida: `401`.
- Sessão válida, mas sem permissão para editar aquele projeto: `403`.

Apesar do nome *Unauthorized*, o `401` está relacionado a credenciais de autenticação. Uma resposta `401` deve incluir o cabeçalho `WWW-Authenticate` com um desafio aplicável. Em certos sistemas, `404` é utilizado no lugar de `403` para não revelar a existência de um recurso protegido.

### 400 vs. 422

- `400`: erro genérico na requisição, como um JSON com sintaxe incorreta.
- `422`: conteúdo sintaticamente válido, mas semanticamente inválido, como uma data final anterior à inicial.

Ambos podem aparecer em validações de APIs. A escolha depende do contrato adotado; não é obrigatório usar `422` para toda validação de dados.

### 502 vs. 503 vs. 504

```mermaid
flowchart LR
    C[Cliente] --> G[Gateway / Proxy]
    G --> S[Servidor de aplicação]
```

- `502`: o gateway recebeu uma resposta inválida do servidor de aplicação.
- `503`: o serviço está temporariamente incapaz de atender.
- `504`: o gateway aguardou o servidor de aplicação e o prazo expirou.

## Aplicação em APIs REST

Exemplo de contrato para uma API de usuários:

| Método | Endpoint | Sucesso | Possíveis erros |
|---|---|---|---|
| GET | `/users` | `200` | `401`, `500` |
| GET | `/users/:id` | `200` | `401`, `403`, `404` |
| POST | `/users` | `201` | `400`, `409`, `422` |
| PATCH | `/users/:id` | `200` ou `204` | `400`, `403`, `404`, `422` |
| DELETE | `/users/:id` | `204` | `403`, `404` |

Os códigos acima são exemplos de escolhas de contrato, não uma lista obrigatória para cada método. Um GET de coleção vazia, por exemplo, normalmente retorna `200` com `[]`, e não `404`.

### Exemplo de resposta HTTP

```http
HTTP/1.1 201 Created
Content-Type: application/json
Location: /users/42

{
  "id": 42,
  "name": "Leonardo"
}
```

O status faz parte da resposta HTTP, independentemente do corpo JSON.

### Backend — NestJS

Exemplo ilustrativo de um controller. Os métodos do service e os DTOs representam código da própria aplicação.

```typescript title="users.controller.ts"
import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  NotFoundException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const user = await this.usersService.findOne(id);

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    return user; // 200 OK
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto); // 201 Created
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    await this.usersService.remove(id); // 204, sem corpo
  }
}
```

O service pode lançar exceções apropriadas para conflitos ou recursos inexistentes. O exemplo não implementa autenticação, validação ou persistência.

### Frontend — Fetch API

`fetch()` não rejeita a Promise somente porque o servidor respondeu com `404` ou `500`. É necessário verificar `response.ok` ou `response.status`.

```typescript title="get-user.ts"
async function getUser(id: string) {
  const response = await fetch(`/api/users/${id}`);

  if (response.status === 401) {
    throw new Error('Autenticação necessária');
  }

  if (response.status === 403) {
    throw new Error('Sem permissão para acessar este recurso');
  }

  if (response.status === 404) {
    throw new Error('Usuário não encontrado');
  }

  if (!response.ok) {
    throw new Error(`Erro HTTP ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}
```

`response.ok` é verdadeiro para respostas de `200` a `299`. O exemplo pressupõe JSON nas respostas bem-sucedidas com corpo. Falhas de rede e cancelamentos precisam ser tratados separadamente.

### Inspecionando a resposta pelo terminal

No PowerShell, use `curl.exe` para chamar o executável do curl:

```powershell
curl.exe -i http://localhost:3000/users/42
```

A opção `-i` inclui os cabeçalhos da resposta na saída, permitindo verificar o status e informações como `Content-Type`.

Também é possível verificar o status na aba **Network** das ferramentas de desenvolvedor do navegador.

## Boas práticas

- Não retorne `200 OK` para mascarar falhas em uma API REST.
- Escolha códigos que representem o resultado real da operação e mantenha o contrato consistente.
- Retorne mensagens de erro claras, sem expor stack traces, credenciais ou detalhes internos sensíveis.
- Não envie corpo em respostas `204` ou `304`.
- Considere `Retry-After` em respostas `429` ou `503` quando for possível informar um prazo para nova tentativa.
- Use backoff em tentativas automáticas; evite repetir operações não idempotentes sem proteção contra duplicação.
- Diferencie falhas de rede de respostas HTTP de erro.
- Não confie somente no status: valide também o conteúdo da resposta quando necessário.

## Referência rápida

| Situação | Código |
|---|---|
| Consulta bem-sucedida | `200` |
| Recurso criado | `201` |
| Processamento assíncrono aceito | `202` |
| Exclusão bem-sucedida sem corpo | `204` |
| URL alterada permanentemente | `301` |
| Cache ainda válido | `304` |
| Dados inválidos | `400` ou `422` |
| Credencial inválida ou ausente | `401` |
| Acesso proibido | `403` |
| Recurso não encontrado | `404` |
| Conflito de estado | `409` |
| Limite de requisições atingido | `429` |
| Falha interna inesperada | `500` |
| Resposta inválida do upstream | `502` |
| Indisponibilidade temporária | `503` |
| Tempo de resposta do upstream excedido | `504` |

## Checklist de estudos

- [ ] Identificar as cinco classes de códigos HTTP.
- [ ] Diferenciar 200, 201, 202 e 204.
- [ ] Diferenciar autenticação e autorização (401 e 403).
- [ ] Entender a diferença entre 400 e 422.
- [ ] Diferenciar 301, 302, 307 e 308.
- [ ] Entender os erros 502, 503 e 504.
- [ ] Implementar respostas adequadas em uma API REST.
- [ ] Tratar erros HTTP corretamente com Fetch API.

## Referências

A imagem de referência enviada (DeCodeDev) apresenta os códigos 200, 301, 302, 400, 401, 403, 404, 500, 502 e 503. Esta anotação complementa a lista com outros códigos relevantes e exemplos próprios de desenvolvimento web.

- [MDN — Códigos de status de respostas HTTP](https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status)
- [RFC 9110 — HTTP Semantics, seção 15](https://www.rfc-editor.org/rfc/rfc9110.html#section-15)
- [IANA — Registro de códigos HTTP](https://www.iana.org/assignments/http-status-codes/)
- [RFC 6585 — Código 429](https://www.rfc-editor.org/rfc/rfc6585.html#section-4)
