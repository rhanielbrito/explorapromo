# ExploraPromo — Estado atual

Data: 08/12/2026

Documentação consolidada na raiz do repositório em `docs/`, sem substituir código existente.

Baseline confirmado em 07/12/2026: Next.js 16.5.1, React 19.3.1, TypeScript, Tailwind, feed com busca, filtros, paginação/masonry, cards e dados de demonstração. O aplicativo está em `app/`, com scripts `dev`, `build`, `start` e `lint`; não há testes automatizados identificados nos scripts. Integrações reais, banco e checkout não foram confirmados.

Branch de trabalho criada: `feature/pc-profile-selector`.

Etapa concluída: importação e consolidação da documentação oficial v0.1, criação do `AGENTS.md` da raiz e registro do baseline.

Fase 1 em andamento: RF-01 implementado em `app/data/pc-profiles.ts`, `app/app/pc-profile-selector.tsx` e seu módulo CSS; integrado entre a introdução e o feed. Inclui perfis demonstrativos, finalidade opcional, orçamento ajustável/removível, limpar preferências, persistência local versionada, validação, fallback e hidratação segura. O feed, busca, filtros, paginação, masonry e cards não foram alterados.

Validação da Fase 1:
- `npx tsc --noEmit --pretty false`: passou.
- `npm run lint`: passou.
- `npm run build`: passou após a implementação de Meu PC.
- `npm run dev -- --hostname 127.0.0.1 --port 3000`: bloqueado pelo ambiente ao associar a porta (`listen EPERM`), portanto o teste visual local continua pendente.
- Não há script de testes automatizados no `package.json`; teste visual manual em navegador ainda pendente.

O usuário confirmou que conseguiu abrir o preview após configurar o acesso ao ambiente; a validação visual completa de desktop/mobile ainda não foi executada pelo agente.

Correção incremental em 08/12/2026:
- O mínimo de R$ 1.000 foi centralizado em `app/data/pc-profiles.ts` e aplicado tanto à entrada manual quanto à validação do `localStorage`; valores acima do mínimo permanecem permitidos.
- O feed passou a exibir um aviso explícito de demonstração antes da busca e dos filtros; os dados atuais continuam sem tratar itens, preços, lojas ou históricos como ofertas reais.
- O feed passou a resumir alertas locais DEMO já criados nos cards, com sincronização entre abas e indicação de que notificações reais ainda não estão conectadas.
- Na etapa anterior, TypeScript e lint passaram; a validação de build desta entrega foi concluída com sucesso.

Entrega incremental — Meu PC:
- Branch `feature/meu-pc-builder` criada a partir do estado de trabalho existente.
- Rota `/meu-pc` adicionada com perfis Estudo, Trabalho, Gamer e Gamer Pro, orçamento, total, valor a gastar, saldo, progresso e espaço reservado para PC Score.
- Categorias verticais com carrosséis independentes, busca, preço-alvo, filtro de meta, seleção/substituição/remoção e marcação de componentes já possuídos.
- Estado da montagem salvo automaticamente em `localStorage`; reinício restaura o estado inicial. RAM, armazenamento e periféricos suportam múltiplos itens.
- Catálogo de componentes demonstrativos reutiliza ofertas existentes quando disponíveis e identifica itens/preços/lojas como DEMO; placeholders também são identificados como DEMO.
- Feed infinito, busca, filtros, cards, masonry e tema existentes foram preservados; o menu principal ganhou o link Meu PC.
- Validação desta entrega: TypeScript, lint e build passaram. Não há testes automatizados configurados no `package.json`; teste visual manual em navegador permanece pendente.

Próxima ação: executar teste visual local em desktop/mobile quando o ambiente permitir. Não afirmar integração, ranking real ou compatibilidade antes de validação.

Correção de publicação: adicionado `wrangler.jsonc` na raiz para que `npx wrangler deploy` encontre a saída estática em `app/out`. O ambiente de deploy deve executar `cd app && npm ci && npm run build` antes do comando Wrangler.

Correção do pipeline de publicação:
- Adicionado workflow manual `.github/workflows/deploy-cloudflare.yml`, que instala as dependências do app, gera a exportação estática Next.js e publica com Wrangler usando a configuração da raiz.
- Adicionado `npm run deploy` no app para o mesmo fluxo local.
- O workflow depende dos secrets `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID`; configure-os em Settings → Secrets and variables → Actions. O comando OpenNext deve ser removido das configurações antigas do pipeline Cloudflare Pages/Workers.
- Publicação não executada nesta alteração; o workflow inicia apenas por acionamento manual.

## Simplificação do MVP — Encontrar PC

Atualização de navegação — 09/12/2026:
- A raiz `/` agora abre Encontrar PC como página principal.
- O feed geral foi preservado em `/explorar` e está disponível pelo botão “Explorar promos” na navegação.
- As demais páginas atualizam o menu para apontar a jornada principal à raiz e o feed a `/explorar`.

Branch de trabalho: `feature/encontrar-pc-mvp`, criada preservando as alterações existentes.

- Adicionada a rota `/encontrar-pc` com seleção de Notebook/Desktop, finalidades Estudos/Trabalho/Jogos, preço máximo, atalhos até R$ 2.000/R$ 3.000/R$ 4.000/R$ 5.000 e limpeza de filtros.
- Resultados filtram somente computadores completos DEMO e atualizam automaticamente; o `OfferGrid` existente mantém masonry e carregamento incremental.
- Adicionadas páginas `/favoritos` e coração nos cards, com persistência local e sincronização por evento local e evento `storage`.
- `Offer` agora comporta `productType`, `purposes`, `specs` e `previousPrice`; ofertas DEMO de notebooks/desktops foram separadas dos componentes.
- Navegação principal reduzida a Explorar, Encontrar PC e Favoritos. `/meu-pc` e demais funcionalidades anteriores foram preservados no código, sem destaque na navegação.
- Montador completo, score avançado, compatibilidade e IA não foram expandidos nesta etapa.

Ajuste visual posterior:
- Removido o bloco “Personalize sua exploração” da página inicial.
- `/encontrar-pc` reorganizado no formato da referência enviada: pergunta central, Notebook/Desktop, finalidade, preço máximo, link de Favoritos e cards filtráveis.
- Filtros agrupados em painel único e adicionado o botão “Buscar promoções”, com rolagem acessível aos resultados.
- A tela recebeu refinamento visual moderno: hero com pergunta preservada, painel de filtros por formato/finalidade/orçamento e cabeçalho de resultados.
- Botões de formato, finalidade e orçamento foram alinhados em grupos consistentes, com estados ativo, hover e foco mais claros.
- O botão “Buscar promoções” permanece dentro da experiência interna, aplicando os filtros e levando aos resultados; a lista ainda é DEMO até a integração autorizada.
- Direção definida: adiar a busca externa em tempo real e priorizar uma lista interna de promoções atualizada aproximadamente a cada hora em marketplaces parceiros autorizados.
- TypeScript e lint passaram após o ajuste; build e teste visual ainda precisam ser executados nesta sessão.

Validação desta entrega:
- `npx tsc --noEmit --pretty false`: passou.
- `npm run lint`: passou.
- `npm run build`: Turbopack bloqueado pelo ambiente (`Operation not permitted` ao criar processo/associar porta); `npx next build --webpack`: passou e gerou `/encontrar-pc`, `/favoritos` e `/meu-pc`.
- Não há testes automatizados configurados no `package.json`; teste visual em navegador continua pendente.
