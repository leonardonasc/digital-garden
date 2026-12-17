# Digital Garden — instruções para agentes

- O projeto é uma aplicação Astro estática/local. O servidor de desenvolvimento deve escutar somente em `127.0.0.1`.
- As anotações Markdown em `content/` são a fonte de verdade. Não mova o conteúdo para código, banco de dados ou serviços externos.
- A coleção `notes` usa o loader glob do Astro: novas pastas e arquivos `.md` entram automaticamente. A categoria vem dos diretórios no caminho do arquivo.
- Preserve os arquivos de anotações existentes. Mudanças no app não devem reescrever conteúdo pessoal.
- Mantenha a interface em português brasileiro, responsiva e funcional nos dois temas. Não carregue fontes, scripts ou estilos por CDN.
- Prefira recursos nativos do Astro/Markdown e dependências já instaladas. Evite novas camadas, estado global e abstrações sem necessidade concreta.
- Ao alterar configuração, mantenha a geração estática e todos os recursos acessíveis offline após `bun install`.
- Verifique mudanças de código com `bun run check` e `bun run build` quando solicitado; não faça commit, push ou deploy sem pedido explícito.
