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
- Para o host de assets do Cloudflare, o build duplica apenas os payloads `__PAGE__.txt` em aliases de nome plano dentro de `app/out`; os arquivos originais do Next.js permanecem intactos. Isso permite navegação client-side nas rotas estáticas sem alterar componentes ou dados.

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

## Cabeçalho e descoberta — 09/12/2026
- A navegação principal fica em uma linha abaixo da logo nas páginas que usam o cabeçalho compartilhado, com quebra de linha em telas estreitas.
- O selo “GUIA RÁPIDO · DEMO” sai da abertura de Encontrar PC nas rotas `/` e `/encontrar-pc`; os produtos e preços demonstrativos continuam identificados como DEMO nos resultados.

## Cadastro manual de notebooks — 09/12/2026

- Os sete links enviados pelo usuário foram cadastrados como anúncios consultados manualmente, com imagem, especificações anunciadas, preço observado, data de consulta e link original. Não há atualização automática de preço ou disponibilidade.
- Os perfis Estudo, Trabalho e Gamer são sugestões de navegação baseadas nas especificações anunciadas, sem alegação de benchmark ou compatibilidade verificada.
- Preço anterior aparece somente quando informado pelo anúncio; preço no Pix é identificado. Histórico não é exibido para esses anúncios porque existe apenas uma observação. Itens demonstrativos seguem identificados como DEMO.

## Consulta à API do Mercado Livre — 09/12/2026

- O primeiro conector consulta somente os sete IDs de anúncio já conferidos, usando a API oficial com token de acesso no ambiente do processo. A descoberta de novos itens fica para depois da validação de permissões.
- O snapshot de preços e atividade é gravado de forma atômica após todas as consultas; falhas preservam o catálogo anterior. A exportação estática requer novo build para refletir o snapshot.
- Preços restritos a outros contextos não são exibidos como preço geral. O conector não presume preço no Pix nem cria histórico ou links afiliados.

## Alertas de preço no MVP — 10/12/2026

- O site oferece alertas individuais por e-mail. O visitante escolhe um produto e um preço-alvo, informa seu e-mail e pode cancelar pelo link no aviso.
- Na primeira versão, a atualização de uma oferta pelo painel aciona a verificação. Se a oferta estiver disponível e o preço atingir ou ficar abaixo do alvo, o ExploraPromo envia um e-mail com o preço observado e um link para a oferta no site. O envio é registrado para evitar repetir o aviso sobre a mesma queda.
- O Canal do WhatsApp divulga promoções gerais por publicação manual. O site oferece um link para seguir o canal. Alertas individuais automáticos por WhatsApp ficam fora do escopo inicial.
- A verificação agendada de preços fica para a fase de automação, quando houver uma fonte autorizada.

## Vitrine de ofertas e páginas por configuração — 10/12/2026

- A página inicial prioriza as ofertas conferidas de notebooks e PCs. A busca guiada continua em `/encontrar-pc` e o catálogo geral em `/explorar`.
- Os cards mostram CPU, GPU, RAM, SSD e tela com os dados cadastrados e deixam explícitos os campos sem confirmação. Preço consultado, data e modalidade de pagamento aparecem junto da oferta.
- Cada configuração cadastrada tem um endereço estável sob `/modelos/`, independente do anúncio da loja. A página reúne apenas ofertas vinculadas àquela configuração e continua disponível se o anúncio sair do catálogo.

## MVP exclusivo de notebooks — 10/12/2026

- Vitrine, catálogo, favoritos e cadastro local passam a tratar exclusivamente de notebooks com ofertas conferidas.
- A busca por finalidade e orçamento permanece em `/encontrar-pc`, com o rótulo Encontrar notebook. O endereço antigo do montador oferece um link para essa busca.
- Desktops, componentes, periféricos e montador ficam fora da experiência publicada do MVP. O código e os dados do protótipo ficam separados do catálogo de notebooks.
