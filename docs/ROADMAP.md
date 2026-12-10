# ExploraPromo — Roadmap e critérios de saída

| Fase | Entrega | Critério para avançar |
|---|---|---|
| 0 | Documentação e inventário | Confirmar baseline, branch e scripts; decisões registradas |
| 1 | Seletor de PC e orçamento | Funciona em desktop/mobile, storage robusto, feed preservado, demo identificada, lint/test/build |
| 2 | Catálogo e backend | Produtos/ofertas separados, dados reais testáveis, autorização e migrações |
| 3 | Admin e afiliados | Cadastro real, links autorizados, disclosure, sem ofertas fictícias públicas |
| 4 | MVP público | Domínio/hospedagem aprovados, SEO, segurança, métricas, ofertas reais de notebooks e operação básica |
| 5 | Automação e radar | Fontes aprovadas, histórico real, expiração, falhas e alertas monitorados |
| 6 | Score e feed personalizado | Dados licenciados, metodologia calibrada, validação, transparência e fallback |
| 7 | Montador e compatibilidade | Validação de conjunto, custo, itens faltantes, testes com configurações reais |
| 8 | Comparadores e upgrade | Score por finalidade, delta validado, custo-benefício e acompanhamento de montagem |
| 9 | Expansão | Otimização, modo vertical, PWA e novas categorias após validação comercial |

Fases 5–7 podem ter protótipos independentes, mas não publicar scoring ou compatibilidade não validada. Prioridade comercial: ofertas reais e aquisição de usuários antes de automação avançada. Não há estimativa de calendário sem inspeção do código e disponibilidade de integrações.

## Fase 1 — testes de aceite
- [x] Usuário novo inicia em Todos; feed funciona sem preferência.
- [x] Cinco perfis exibidos com referência e orçamento demonstrativos.
- [x] Seleção única e estado de foco/teclado acessível; finalidade opcional.
- [x] Alteração de perfil sugere orçamento somente se não definido manualmente.
- [x] Orçamento ajustável/removível; não filtra itens individualmente.
- [x] Recarregar preserva preferências; limpar restaura Todos; storage inválido ou bloqueado não quebra página.
- [ ] Sem erro de hidratação, overflow global em tela estreita ou perda dos filtros. (teste visual pendente)
- [x] Recolher/expandir sem perder estado; feed, pesquisa, paginação e cards preservados por integração estrutural.
- [x] Não exibe compatibilidade, ranking real, FPS ou delta fictício.
- [ ] Verificar lint, testes existentes/novos quando viáveis e build; lint e TypeScript passaram, build bloqueado pelo ambiente/Next.
- [x] Diff revisado; nenhuma credencial ou informação comercial reservada; sem merge/push/deploy automático.

## MVP simplificado — Encontrar PC
- [x] Feed geral preservado com busca, filtros, paginação/infinite scroll, masonry e cards.
- [x] `/encontrar-pc` para notebooks e desktops completos com filtros reativos de tipo, finalidade e orçamento.
- [x] Atalhos de orçamento e limpeza de filtros sem exigir finalidade ou preço.
- [x] Favoritos locais em `/favoritos`, com sincronização entre cards, telas e abas.
- [x] Catálogo DEMO diferencia componentes de computadores completos e não publica benchmarks ou desempenho estimado.
- [ ] Integrações reais, atualização de catálogo, histórico verificável e checkout autorizado.

O montador completo, compatibilidade, PC Score avançado e IA foram adiados para depois da validação da descoberta de ofertas.

## Indicadores para validação comercial
Cliques, taxa de clique, receita efetivamente atribuída, atualidade do catálogo, retenção, montagens salvas, alertas e custos. Não tratar hipóteses financeiras como previsão.
