# ExploraPromo — Requisitos do produto

Versão 0.1 · 07/12/2026 · Proposta de evolução incremental

## 1. Visão
Plataforma brasileira de descoberta de ofertas, comparação e montagem de computadores, gratuita para consulta, monetizada principalmente por links de afiliados. Ajudar o consumidor a decidir o que comprar, onde comprar e quando comprar. Foco em hardware, computadores, notebooks, periféricos e acessórios de informática. Não vender diretamente nem exigir cadastro para explorar. O nome interno e público de trabalho permanece ExploraPromo. Nenhuma informação comercial reservada deve constar do repositório público.

## 2. Jornadas
- Explorar todas as ofertas sem personalização (padrão inicial).
- Selecionar um perfil de PC, finalidade e orçamento total; explorar recomendações relevantes.
- Montar PC do zero, salvar e acompanhar custo e desempenho estimado.
- Informar PC atual, comparar alternativas de upgrade e impacto estimado.
- Acompanhar preço de um item ou conjunto; receber alertas quando critérios forem atendidos.
- Consultar histórico real, comparar lojas e visitar a oferta por link autorizado.

## 3. MVP — sequência de entrega
### RF-01 — Seletor de perfil (primeira implementação)
No topo da página inicial, abaixo da busca ou no local que melhor se integre ao layout atual, apresentar um seletor compacto, recolhível, responsivo, que não substitua o feed. Opções: Todos (padrão), Essencial, Entrada, Intermediário, Avançado, Entusiasta. Uma única seleção. Finalidade opcional: jogos, escritório/estudos, produtividade; permitir não definida. Orçamento total do gabinete (CPU, GPU quando necessária, placa-mãe, RAM, armazenamento, fonte, gabinete, cooler quando necessário), excluindo periféricos, sistema operacional e frete por padrão, informado explicitamente; pode ser ajustado ou removido. Não usar orçamento como teto por peça.

| Perfil | Descrição indicativa | Referência visual (pts DEMO) | Orçamento inicial DEMO |
|---|---|---:|---:|
| Todos | Navegação livre | — | — |
| Essencial | Escritório e estudos | 1500 | R$ 1800 |
| Entrada | Jogos leves | 3500 | R$ 2500 |
| Intermediário | Jogos em Full HD | 5500 | R$ 4000 |
| Avançado | Jogos em Quad HD | 7500 | R$ 6500 |
| Entusiasta | Jogos em alta resolução | 9500 | R$ 10000 |

Valores ilustrativos, não preços de mercado ou garantias de FPS. Exibir indicação visível de demonstração; não apresentar como classificação validada. Orçamento sugerido apenas quando ainda não personalizado; preservar orçamento explicitamente definido ao mudar perfil. Todos desativa personalização; limpar preferências restaura estado inicial. Controle sugerido: R$ 1.000–15.000, passo de R$ 100, editável/removível, sem impedir valores maiores por entrada numérica se implementada. Nenhuma seleção deve alegar compatibilidade.

Persistir preferências em localStorage versionado, sem login; validar JSON, valores e enum; fallback seguro em erro ou storage indisponível; evitar hydration mismatch em Next.js. Teclado, foco visível, rótulos acessíveis e estado selecionado programático. Desktop horizontal, mobile rolagem horizontal sem overflow global, expansão/recolhimento acessível. Nesta etapa, o feed permanece funcional e inalterado quanto a ranking; explicar que recomendações ainda não estão ativas. Não criar ranking fictício.

### RF-02 — Catálogo e ofertas reais
Produto canônico separado de ofertas por loja, SKU/MPN/GTIN quando disponíveis, variantes (VRAM, capacidade, revisão), categoria, marca, especificações e procedência. Uma oferta identifica vendedor, condição, disponibilidade, preço, moeda BRL, modalidade de pagamento, frete quando conhecido, link original, link afiliado autorizado e horário de verificação. Não misturar novo, usado e recondicionado. Não publicar valores ou links simulados como reais. Ofertas expiradas/inativas não entram no ranking principal.

### RF-03 — Painel administrativo e monetização
CRUD de catálogo/lojas/ofertas; autenticação e autorização de administrador no servidor; auditoria de alterações; cadastro manual, publicação/despublicação, importação autorizada; divulgação clara dos links de afiliados. Registrar eventos mínimos de clique quando permitido pelo programa. Não alterar links para contornar termos. Nenhuma compra é realizada pelo site.

### RF-04 — Feed inteligente
Preservar paginação e filtros existentes. Ranking por relevância à finalidade e ao perfil, qualidade da oferta, atualidade e disponibilidade; não esconder todas as demais peças. Alternância Todos/Para meu PC e explicação de motivos. Enquanto dados insuficientes, manter ranking padrão e sinalizar ausência de classificação. Não confundir adequação ao perfil com compatibilidade com montagem específica. Não personalizar com atributos sensíveis. Sem manipular ranking por maior comissão sem transparência.

### RF-05 — Histórico e radar
Registrar observações com data e fonte, sem fabricar pontos retroativos. Comparar preços do mesmo SKU/condição/modalidade, considerando frete conhecido. Alertas por produto ou configuração com preço-alvo e opção de cancelamento; notificações deduplicadas e com cooldown. Sem dados suficientes, mostrar indisponibilidade. Favoritos e alertas persistentes com autenticação opcional após validação do MVP.

### RF-06 — Montador
Selecionar CPU, GPU ou vídeo integrado quando aplicável, placa-mãe, RAM, armazenamento, fonte, gabinete e cooler. Preço total, itens faltantes e alternativas por categoria. Compatibilidade independente do PC Score: socket, chipset/BIOS, geração RAM, slots, dimensões, interfaces, energia, conectores e refrigeração. Status compatível/incompatível/não verificado com motivo. Sem declarar conjunto compatível se houver dependência crítica desconhecida. Substituição recalcula custo e score quando houver dados. Salvar montagem e eventualmente compartilhar link, sem publicar dados pessoais.

### RF-07 — Métricas e comparação
PC Score (desempenho), Value Score (custo-benefício), Deal Score (qualidade da oferta), todos independentes da validação de compatibilidade. Metodologia em SCORING.md. Comparação CPU/GPU, ranking de desempenho por real, sugestões de upgrade e estimativas de FPS somente com dados suficientes e metodologia explícita.

### RF-08 — Expansão
Busca por orçamento e meta de desempenho, otimização de configurações compatíveis, monitoramento do conjunto, cupons verificados, calculadoras técnicas, PWA e personalização comportamental opcional. Stories/modo Explorar vertical podem ser retomados após a base comercial. Comunidade e IA avançada ficam fora do primeiro MVP.

## 4. Requisitos não funcionais
- Preservar Next.js/React/TypeScript/Tailwind e padrões existentes após inspeção do repositório; sem dependências desnecessárias.
- Mobile-first, tema escuro existente, boa leitura e navegação por teclado; meta WCAG 2.2 AA (a validar).
- SEO com URLs canônicas e páginas de produtos indexáveis, links de paginação acessíveis além de rolagem infinita; não indexar dados demo como ofertas reais.
- Segurança: chaves apenas no servidor, validação de entrada, controle de acesso, limites de requisição, proteção contra SSRF em importação de URLs, logs sem segredos; revisão LGPD e termos de afiliados antes de produção.
- Testabilidade, migrações versionadas, backups, observabilidade e tratamento de falhas. Não misturar ambientes de demonstração e produção.
- Coleta exclusivamente por APIs, feeds autorizados ou cadastro manual, conforme permissões; não presumir aprovação de lojas.

## 5. Métricas de negócio
Visitantes, cliques atribuíveis, taxa de saída para loja, conversão quando informada pelo afiliado, receita por mil visitas, retorno de usuários, montagens salvas, precisão/atualidade de ofertas, alertas entregues. Não coletar informações desnecessárias. Meta inicial: publicar ofertas confiáveis e validar aquisição e monetização antes de investir em IA/otimização avançada.

## 6. Simplificação do MVP — descoberta de computadores
O MVP prioriza descoberta de ofertas de hardware, notebooks e computadores desktop completos. As experiências principais são Explorar, Encontrar PC e Favoritos.

- `/encontrar-pc` oferece seleção simples de Notebook/Desktop, finalidade Estudos/Trabalho/Jogos, preço máximo opcional e atalhos de orçamento até R$ 2.000, R$ 3.000, R$ 4.000 e R$ 5.000.
- Resultados de computadores completos atualizam automaticamente conforme os filtros, sem botão de pesquisa, e reutilizam o feed masonry/infinito.
- Cards podem ser favoritados sem autenticação; os IDs são persistidos localmente e sincronizados entre telas/abas.
- O catálogo diferencia componentes de computadores completos e suporta tipo, finalidades, especificações, preço atual, preço anterior verificável, loja e link.
- Enquanto não houver integrações reais, os dados demonstrativos devem permanecer explicitamente rotulados como DEMO.
- Montador completo, PC Score avançado, compatibilidade e IA ficam adiados; implementações parciais existentes devem ser preservadas, mas não são prioridade de navegação.
