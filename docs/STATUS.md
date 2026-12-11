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

## Ajuste do cabeçalho — 09/12/2026
- Removido “GUIA RÁPIDO · DEMO” da abertura de `/` e `/encontrar-pc`.
- Os menus passaram para baixo da logo no cabeçalho das páginas públicas; a navegação quebra a linha em telas estreitas sem causar rolagem horizontal global.
- Validação local: `npm run lint` e `npm run build` passaram. No navegador, a navegação ficou abaixo da logo em 1280 px e 375 px; o selo não aparece nas duas rotas e não houve overflow global em 375 px.

## Cadastro manual de notebooks — 09/12/2026

- Sete notebooks dos links enviados foram adicionados ao catálogo local com imagem do anúncio, descrição, especificações, preço observado e perfil sugerido.
- Os cards distinguem preços consultados dos itens DEMO, identificam condições de Pix e mostram a data da consulta. O histórico fica indisponível onde não há série de preços.
- Preço e disponibilidade dependem de nova conferência na loja; não há sincronização automática.
- Validação: `npm run lint` e `npm run build` passaram; o navegador exibiu 13 computadores ao todo e 2 notebooks no filtro Gamer. A imagem local testada respondeu HTTP 200 como `image/webp`.

## Conector Mercado Livre — 09/12/2026

- Identificados os IDs dos sete anúncios e adicionado o sincronizador de leitura da API oficial para item, atividade e preços. A resposta HTTP 403 sem token confirmou que a consulta real depende de autenticação.
- O catálogo usa o último snapshot válido durante o build; na ausência de sincronização, mantém os dados manuais datados. Não há token configurado, renovação OAuth, agendamento ou atualização automática do site publicado.
- Instruções e limites operacionais em `docs/MERCADOLIVRE.md`.
- Validação: 4 testes do conector passaram, `npm run lint` e `npm run build` passaram, e `git diff --check` passou. `npm run sync:ml` sem token encerrou com instrução de configurar `MELI_ACCESS_TOKEN`; nenhuma consulta autenticada foi executada.

## Alertas de preço no MVP — 10/12/2026

- Definidos alertas individuais por e-mail após a atualização de ofertas no painel e divulgação manual de promoções em um Canal do WhatsApp. Consulte [Registro de decisões](DECISIONS.md#alertas-de-preço-no-mvp--10122026).
- A implementação dos envios por e-mail e a inclusão do link do canal no site estão pendentes. Os alertas locais atuais seguem em demonstração.

## Vitrine de ofertas e páginas por configuração — 10/12/2026

- Adicionadas vitrine inicial com sete notebooks conferidos, ficha técnica padronizada nos cards e sete páginas estáticas compartilháveis por configuração.
- Os preços dependem da última consulta registrada. Novos filtros de hardware, histórico real e envios por e-mail continuam pendentes.

## MVP exclusivo de notebooks — 10/12/2026

- A vitrine, a busca, o catálogo, os favoritos e o cadastro local foram restringidos a notebooks. Favoritos e alertas locais de categorias anteriores ficam fora da interface.
- O site mantém as sete fichas por configuração e a rota de busca existente. As alterações do painel ainda ficam somente no navegador.

## Navegação principal — 10/12/2026

- Removida a opção “Explorar catálogo” do menu principal. A rota `/explorar` permanece disponível por endereço direto.

## Filtro da página de ofertas — 10/12/2026

- A vitrine inicial ganhou filtros simples por Estudos, Trabalho e Gamer, usando as finalidades já cadastradas nos notebooks. A seleção de uma opção filtra os cards; selecioná-la novamente restaura todas as ofertas.
- Validação: lint e build passaram; no navegador, Estudos exibiu 6 ofertas, Trabalho 5, Gamer 1, e um segundo clique em Gamer restaurou as 7 ofertas.

## Publicação no Cloudflare — 11/12/2026

- O build estático atual foi publicado manualmente no Worker existente do ExploraPromo, sem push ou merge na `main`.
- O export do Next.js gera payloads de navegação em subdiretórios `__next.*`; o `build` agora prepara aliases na saída estática para os caminhos solicitados pela navegação client-side no Cloudflare.
- Versão verificada no painel: `89dd5095`, status Ready. No site público, a página inicial, a navegação para Encontrar notebook, o filtro Gamer (1 resultado) e a ficha técnica foram testados.
- Os preços e a disponibilidade continuam dependentes de nova conferência nas lojas. Não há sincronização automática do site publicado.
- O build conectado ao Git no painel Cloudflare ainda apresenta falhas anteriores de configuração; esta publicação foi feita por upload manual. Uma próxima implantação automática requer revisar a configuração de build/deploy sem sobrescrever esta versão inadvertidamente.

## Ajuste da marca visível — 11/12/2026

- A logo textual dos cabeçalhos público e administrativo passa a mostrar “Note Promo”. O nome técnico do projeto, a documentação, os metadados e o endereço publicado continuam ExploraPromo.
- Alteração publicada manualmente no Cloudflare em 11/12/2026, versão `bb176233` (Ready). Conferidos no site público a logo “Note Promo”, os 7 cards da página inicial e a navegação para Encontrar notebook.
