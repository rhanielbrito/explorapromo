# ExploraPromo — Estado atual

Data: 07/12/2026

Documentação consolidada na raiz do repositório em `docs/`, sem substituir código existente.

Baseline confirmado em 07/12/2026: Next.js 16.5.1, React 19.3.1, TypeScript, Tailwind, feed com busca, filtros, paginação/masonry, cards e dados de demonstração. O aplicativo está em `app/`, com scripts `dev`, `build`, `start` e `lint`; não há testes automatizados identificados nos scripts. Integrações reais, banco e checkout não foram confirmados.

Branch de trabalho criada: `feature/pc-profile-selector`.

Etapa concluída: importação e consolidação da documentação oficial v0.1, criação do `AGENTS.md` da raiz e registro do baseline.

Fase 1 em andamento: RF-01 implementado em `app/data/pc-profiles.ts`, `app/app/pc-profile-selector.tsx` e seu módulo CSS; integrado entre a introdução e o feed. Inclui perfis demonstrativos, finalidade opcional, orçamento ajustável/removível, limpar preferências, persistência local versionada, validação, fallback e hidratação segura. O feed, busca, filtros, paginação, masonry e cards não foram alterados.

Validação da Fase 1:
- `npx tsc --noEmit --pretty false`: passou.
- `npm run lint`: passou.
- `npm run build`: bloqueado pelo Turbopack ao iniciar subprocesso e associar porta (`Operation not permitted`).
- `npx next build --webpack`: bloqueado por erro do Next ao interpretar `tsc --showConfig`, apesar da verificação TypeScript isolada passar.
- Não há script de testes automatizados no `package.json`; teste visual manual em navegador ainda pendente.

Próxima ação: executar teste visual local em desktop/mobile quando o ambiente permitir e resolver a validação do build; depois revisar os critérios pendentes da Fase 1. Não afirmar integração, ranking real ou compatibilidade antes de validação.

Correção de publicação: adicionado `wrangler.jsonc` na raiz para que `npx wrangler deploy` encontre a saída estática em `app/out`. O ambiente de deploy deve executar `cd app && npm ci && npm run build` antes do comando Wrangler.
