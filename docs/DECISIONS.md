# ExploraPromo — Registro de decisões

## Confirmadas na discussão
- Manter nome de trabalho ExploraPromo, foco Brasil e hardware/informática.
- Preservar repositório e funcionalidades atuais; desenvolvimento incremental com Codex e planejamento no ChatGPT.
- Nome comercial e domínio pretendido não devem aparecer no repositório público.
- Cabeçalho para seleção de perfil/nível de PC e orçamento; proposta de pontuação do conjunto.
- Monetização por afiliados; sem venda direta ou cadastro obrigatório para explorar.

## Propostas a validar
- Cinco perfis, faixas e pesos de score demonstrativos; calibrar com benchmarks reais autorizados.
- PC Score, Value Score, Deal Score separados de compatibilidade.
- PostgreSQL/Supabase na fase de backend, após revisão da infraestrutura.
- Controle de orçamento inclui gabinete completo; padrão Todos e preservação de orçamento manual.
- MVP público após dados reais, antes de ferramentas avançadas.
- Lojas a investigar: Amazon Brasil, Mercado Livre, KaBuM!, Pichau, TerabyteShop, AliExpress, Shopee, Magalu; nenhuma integração ou comissão assumida como aprovada.

## Pendências
Verificar checkout atual, scripts, estrutura, disponibilidade de fontes autorizadas, licenças de benchmarks, regras de afiliação, segurança, LGPD, hospedagem e restrições funcionais eventualmente aplicáveis à atividade empresarial. Confirmar design na aplicação executada. Nenhum resultado de teste registrado nesta entrega.

## Decisões técnicas da Fase 1
- Preferências ficam em `localStorage` sob `explorapromo:pc-preferences:v1`, com validação de versão, enums e orçamento antes da hidratação.
- O estado inicial renderizado é sempre `Todos` sem orçamento; a leitura do navegador ocorre após a montagem para evitar hydration mismatch.
- A troca de perfil preserva orçamento definido manualmente; caso contrário, aplica apenas o orçamento DEMO sugerido pelo perfil. `Todos` remove a sugestão.
- O orçamento é uma preferência de conjunto e não filtra ofertas individuais nem ativa ranking, compatibilidade ou recomendações nesta fase.
- A seleção usa controles acessíveis e rolagem horizontal em telas estreitas; o feed existente permanece fora do estado de personalização.
- O orçamento persistido e digitado respeita o mínimo do controle (R$ 1.000); valores maiores continuam aceitos e o campo vazio remove o limite.

## Decisões técnicas do Meu PC
- A rota `/meu-pc` usa o catálogo existente como fonte exclusivamente DEMO, sem afirmar disponibilidade, histórico, benchmark, compatibilidade ou PC Score.
- A montagem é persistida em `localStorage` sob `explorapromo:pc-builder:v1`, com fallback seguro quando o storage não está disponível.
- RAM, armazenamento e periféricos aceitam múltiplos itens; os demais slots substituem o componente anterior. Componentes marcados como já possuídos não entram no valor “A gastar”, mas permanecem no total dos componentes.
- Preço-alvo, busca e filtro “Só dentro da meta” são estados locais por categoria e não removem componentes já selecionados.

## Decisão de publicação estática

- O deploy do Cloudflare é executado na raiz do repositório e usa o `wrangler.jsonc` raiz, apontando para `app/out`.
- O build deve ser executado antes do deploy com `cd app && npm ci && npm run build`; o Wrangler não gera a saída do Next.js sozinho.
- O deploy automatizado usa GitHub Actions manual (`workflow_dispatch`) para executar o build estático e `wrangler deploy` com o arquivo raiz; não usar o preset OpenNext do Cloudflare para este projeto.
- O workflow requer os secrets `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID`; nenhum segredo deve ser armazenado no repositório.

## Simplificação do MVP — 08/12/2026
- A navegação principal prioriza Explorar, Encontrar PC e Favoritos. `/meu-pc` permanece preservado como código existente, mas não é destaque do MVP simplificado.
- Encontrar PC filtra apenas ofertas marcadas como notebook ou desktop completo; componentes individuais não entram nesse resultado.
- Finalidade e orçamento são filtros locais reativos, sem ranking, benchmark, FPS ou recomendação de desempenho inventados.
- Favoritos usam somente IDs em `localStorage` (`explorapromo:favorites:v1`) e um evento local/storage para sincronização entre cards, páginas e abas.
- O catálogo pode conter campos opcionais de tipo, finalidades, especificações e preço anterior; a ausência de preço anterior permanece explícita.
- Montador avançado, PC Score, compatibilidade e IA ficam adiados até existirem dados reais, metodologia validada e critérios de publicação.

## Navegação principal — 09/12/2026
- A página inicial `/` passa a apresentar a jornada Encontrar PC.
- O feed geral de ofertas continua preservado em `/explorar`, acessado pelo menu “Explorar promos”.
- `/encontrar-pc` permanece disponível para compatibilidade com links já compartilhados; a navegação aponta para a página inicial como destino principal.

## Ajuste visual da descoberta — 08/12/2026
- O bloco “Personalize sua exploração” foi removido da página inicial para manter o feed de ofertas direto.
- A rota `/encontrar-pc` concentra a jornada visual de descoberta: tipo de PC, finalidade, preço máximo, Favoritos e feed de computadores DEMO.
- Os filtros ficam agrupados em um painel único e o botão “Buscar promoções” conduz o usuário aos resultados filtrados.
- A tela mantém a pergunta principal e usa uma hierarquia visual com guia rápido, painel de filtros, CTA e cabeçalho de resultados; os dados continuam explicitamente DEMO.
- Os controles de Encontrar PC usam grupos segmentados e grades de largura uniforme para facilitar leitura, toque e comparação visual.
- “Buscar promoções” aplica a seleção à lista interna e leva o usuário aos resultados; não abre busca externa nem importa resultados sem fonte autorizada.

## Escopo comercial inicial — 08/12/2026
- Adiar a busca externa em tempo real.
- Priorizar uma lista interna de promoções captadas aproximadamente de hora em hora em marketplaces parceiros, usando somente APIs, feeds ou métodos autorizados.
- Cada oferta deverá manter origem, loja, preço, disponibilidade e horário da última verificação; até a integração autorizada, os dados permanecem DEMO.
