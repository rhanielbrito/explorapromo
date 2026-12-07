# ExploraPromo — Metodologia de pontuação (proposta)

Status: conceitual, não calibrada. Nenhuma pontuação abaixo constitui benchmark real.

## 1. Separação de métricas
PC Score: desempenho relativo estimado para uma finalidade; escala nominal 0–10.000. Value Score: desempenho em relação ao custo total; escala 0–100 apenas após calibração. Deal Score: atratividade de uma oferta em relação ao histórico e alternativas comparáveis; escala 0–100 após calibração. Compatibilidade: avaliação categórica independente; não é nota de desempenho.

## 2. Perfis ilustrativos
Essencial: até 2000; Entrada: acima de 2000 até 4000; Intermediário: acima de 4000 até 6000; Avançado: acima de 6000 até 8000; Entusiasta: acima de 8000 até 10000. Referências visuais 1500/3500/5500/7500/9500. São cortes de protótipo, não garantias de resolução/FPS. A classificação final depende de finalidade, resolução, testes e versão do modelo; notas de finalidades distintas não são diretamente comparáveis.

## 3. PC Score: hipótese inicial de pesos
| Componente | Jogos | Escritório | Produtividade geral |
|---|---:|---:|---:|
| GPU | 55% | 5% | 30% |
| CPU | 30% | 45% | 35% |
| RAM | 10% | 25% | 20% |
| Armazenamento | 5% | 25% | 15% |

Modelo de protótipo: scoreBase = soma(peso × subscore normalizado), com pesos somando 1. Subscores exigem escalas calibradas com referências fixas por versão. Não comparar números brutos de benchmarks diferentes diretamente. Não transformar ausência de dados em zero nem renormalizar silenciosamente pesos; retornar indisponível ou parcial com cobertura explícita. Vídeo integrado é componente avaliado conforme finalidade, não GPU ausente igual a zero. RAM e SSD devem considerar suficiência e desempenho efetivo, com ganhos marginais decrescentes; capacidade isolada não representa velocidade. Para produtividade, separar cargas (renderização CPU, GPU, edição) futuramente. A média ponderada não é suficiente para prever gargalos: validar posteriormente em sistemas completos e por jogo/resolução; nenhuma penalidade arbitrária apresentada como medida real.

Exemplo aritmético DEMO: CPU 5500; GPU 5500; RAM 6500; SSD 7500. Score jogos = 0,30×5500 + 0,55×5500 + 0,10×6500 + 0,05×7500 = 5700. Com custo hipotético R$ 3738: 1525 pontos por R$ 1000 (aprox.) e R$ 655,79 por 1000 pontos. Não são medições.

## 4. Fontes e calibração
Levantar fontes de benchmarks CPU single/multi-thread, GPU raster/RT por resolução, testes de jogos, RAM/SSD; verificar licença de uso e redistribuição antes de ingestão. Guardar modelo exato, versão do teste, unidade, data, metodologia, condições de teste e fonte. Preferir dados reproduzíveis, mesmo ambiente/teste e cobertura adequada. Não copiar catálogos sem permissão. Criar conjunto de PCs de referência, comparar previsões com resultados medidos, avaliar erro por faixa e finalidade, publicar versão, limitações e data. Revisar pesos e faixas com base no erro; manter referência histórica e não alterar resultados silenciosamente. Tratar outliers, variantes e dados insuficientes. Exibir estimativa, não promessa de FPS. Estimativas de FPS exigem jogo, resolução, preset, tecnologias de upscaling/frame generation e condições conhecidas.

## 5. Value Score
Primeira medida transparente: pontos por R$ 1000 = score / custoTotal × 1000; custo por 1000 pontos = custoTotal / score × 1000. Se custo ou score inválido/ausente, não calcular. Comparar builds completos, compatíveis, mesma finalidade e versão, preços com data e mesma base de pagamento/frete. Não comparar um orçamento parcial com um PC completo. Para nota 0–100, definir coorte comparável e calibrar percentis ou referências fixas; exibir amostra e data. Não publicar nota numérica até validar coorte. Melhor custo-benefício não significa maior desempenho absoluto.

## 6. Deal Score
Proposta: combinar preço relativo ao histórico do mesmo produto/condição, comparação com ofertas contemporâneas equivalentes, atualidade e confiabilidade da observação. Exemplo de pesos apenas para experimentação futura: histórico 50%, comparação 35%, atualidade/confiabilidade 15%. Definir janela (ex.: 30/90 dias), cobertura mínima, tratamento de cupons, frete, Pix/cartão e estoque. Histórico incompleto não deve ser substituído por preço riscado de varejista. Se insuficiente, mostrar “sem histórico suficiente” e fatos observados. Vendedor, garantia, condição e disponibilidade devem estar visíveis. Não utilizar comissão afiliada como indicador de qualidade.

## 7. Compatibilidade
Avaliar regras determinísticas com especificações verificadas: socket/BIOS/chipset, DDR, dimensões, portas, conectores, capacidade/qualidade da fonte, térmica, interfaces e demais dependências. Resultado compatível/incompatível/não verificado, com motivos e dados faltantes. Não afirmar compatibilidade a partir do perfil. Exibir alertas críticos e bloquear recomendação automática de build incompatível ou não verificado em item crítico. PC Score não certifica segurança elétrica.

## 8. Impacto de upgrade
Delta = scoreConfigNova − scoreConfigAtual, mesma finalidade e versão e dados suficientes. Avaliar substituição no contexto do conjunto e custo incremental; não simplesmente somar pontuação da peça. Sem montagem conhecida, mostrar apenas relevância potencial, nunca delta individual apresentado como real.

## 9. Critérios de publicação
Testes unitários de normalização, pesos, limites, valores ausentes, custo zero, versões, compatibilidade, variantes e repetibilidade. Comparação com benchmarks externos autorizados, documentação pública e revisão de erro. Até cumprir esses critérios, manter valores numéricos explicitamente DEMO e separados dos dados reais.
