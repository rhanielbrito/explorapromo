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

## Decisão de publicação estática

- O deploy do Cloudflare é executado na raiz do repositório e usa o `wrangler.jsonc` raiz, apontando para `app/out`.
- O build deve ser executado antes do deploy com `cd app && npm ci && npm run build`; o Wrangler não gera a saída do Next.js sozinho.
