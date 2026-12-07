# ExploraPromo — Arquitetura proposta

Baseline relatado anteriormente: Next.js, React, TypeScript, Tailwind, feed infinito, masonry, busca, filtros, cards e dados simulados. Não houve revalidação do checkout nesta entrega; o Codex deve inspecionar a branch, estrutura, lockfile, scripts e componentes antes de alterar. Não presumir caminhos, versões ou dependências.

## 1. Evolução incremental
1. UI e configuração de perfis em TypeScript, estado local e persistência versionada; sem banco nem mudança estrutural nessa etapa.
2. API e catálogo persistente, PostgreSQL/Supabase como proposta sujeita a aprovação; separar acesso público de operações administrativas.
3. Cadastro real e monetização; coleta autorizada em jobs separados com idempotência, backoff, rate limit e logs.
4. Histórico, normalização, scoring versionado e recomendações.
5. Montador, compatibilidade, alertas e otimização.

## 2. Componentes lógicos
UI (feed, perfis, produto, montagem, admin) → API/serviços → banco. Adaptadores de lojas → fila/job de ingestão → validação/normalização → ofertas e observações. Worker de alertas → provedor de notificação. Motor de score e compatibilidade independentes da UI; funções determinísticas testáveis. Admin via autenticação e autorização no servidor. Não executar tarefas longas dentro da requisição de página.

## 3. Modelo de dados proposto (não é migração executável)
| Entidade | Campos/relacionamentos principais |
|---|---|
| categories, brands | id, slug, nome |
| products | id, categoria, marca, modelo, variante, MPN/GTIN quando disponíveis, slug |
| product_specs | produto, tipo/valor/unidade, fonte, data, validação |
| stores | id, nome, domínio permitido, status, política de integração |
| offers | produto, loja, vendedor, id externo, condição, preço em centavos BRL, modalidade, frete nullable, estoque/status, URL, link afiliado, verificado_em |
| price_history | oferta, preço, modalidade, frete nullable, disponibilidade, observado_em, fonte |
| benchmarks | produto, teste/versão, métrica/unidade, valor, condições, fonte, licença, data |
| scoring_models | versão, finalidade, pesos, referências, status/calibração |
| score_results | montagem/produto quando pertinente, versão, finalidade, dados/cobertura, score, calculado_em |
| coupons | loja, código, regra, validade, verificação |
| profiles/preferences | usuário opcional, finalidade, nível, orçamento; preferências anônimas locais inicialmente |
| favorites, price_alerts | usuário, produto/montagem, alvo, canal, consentimento, status |
| pc_builds, pc_build_items | proprietário, finalidade, versão, itens por slot, quantidade, referência de produto |
| click_events | oferta, data, identificador pseudônimo se necessário; retenção definida |
| ingestion_runs, admin_audit | fonte, status, contadores, erros sanitizados, ator e data |

Identidade de oferta deve ser estável (loja + id externo e vendedor/variante quando necessário). Índices para ofertas ativas por categoria/produto, histórico por oferta/data, alertas pendentes. Preço em centavos inteiros, horários UTC e exibição local. Null explícito para desconhecido. RLS se Supabase; políticas de leitura pública restritas a registros publicados; escrita administrativa/worker autorizada. Não guardar segredos em tabelas públicas. Usuários por provedor de auth, não senhas próprias.

## 4. Contratos iniciais propostos
PcProfileId = all | essential | entry | intermediate | advanced | enthusiast. Purpose = gaming | office | productivity | unspecified. Preferences v1 = {version:1, profileId, purpose, budgetCents:number|null, budgetSource: manual|suggested|none}. Persistência sugerida: explorapromo:pc-preferences:v1. Validar em runtime, hidratar após montagem, fallback em erro, sincronização entre abas opcional. Não usar a preferência para excluir ofertas nesta primeira etapa.

Rotas futuras indicativas (adaptar ao existente): GET /api/offers com cursor estável e filtros; GET /api/products/:id; GET /api/products/:id/history; endpoints autenticados para admin, builds e alertas. Links afiliados conforme regras de cada programa; eventos de clique sem open redirect nem alteração indevida de URL. Não implementar rotas fictícias nesta fase.

## 5. Segurança e operação
Segredos em ambiente server-only, .env.example sem valores reais, .gitignore verificado, nenhuma informação comercial reservada em commits, exemplos, screenshots, metadados ou logs. Validar URLs/host e impedir SSRF caso importação de URL futura; proteger contra XSS e entradas inválidas. Política de privacidade, transparência de afiliação, revisão LGPD e regras de lojas. Backups/restauração, observabilidade, testes, migrações e ambiente de staging antes de produção. Evitar adicionar SDKs sem necessidade e manter lockfile. Decisões de hospedagem e banco dependem de custo, termos comerciais e volume.
