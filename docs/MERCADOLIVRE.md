# Consulta oficial de anúncios do Mercado Livre

O ExploraPromo tem um sincronizador de leitura para os sete notebooks cadastrados. Os IDs de anúncio estão em `app/data/mercadolivre-items.json`. O comando `npm run sync:ml`, executado dentro de `app/`, consulta `/items/{id}` e `/items/{id}/prices` com a API oficial e grava `app/data/mercadolivre-snapshot.json` somente quando todas as consultas passam. Ele não altera os links `meli.la` informados pelo usuário.

Para executar, configure `MELI_ACCESS_TOKEN` no ambiente seguro do processo e rode `npm run sync:ml`. O token deve vir de um aplicativo autorizado pelo fluxo OAuth do Mercado Livre; nunca o salve no repositório, no navegador ou em logs. A API retornou HTTP 403 sem token durante a implementação. O acesso efetivo a anúncios de terceiros e aos preços precisa ser confirmado com as permissões do aplicativo. O token expira e sua renovação automática ainda não está implementada.

O sincronizador aceita apenas preços BRL positivos de contexto geral do marketplace, ignora preços restritos a perfis específicos, e marca anúncios inativos para não aparecerem. Ele não supõe que o preço retornado seja o mesmo preço no Pix visto no site. Em falha, mantém o snapshot anterior. O snapshot é incorporado ao Next.js durante o build; a exportação estática só mostra valores novos depois de novo build e publicação manual. Enquanto não houver consulta bem-sucedida, os sete cards exibem os preços manuais com a data original.

Não há descoberta automática de novos anúncios, agendamento, histórico confiável de preços nem geração automática de links de afiliado nesta etapa. Para ampliar o catálogo, valide primeiro as permissões da API de busca e as regras aplicáveis ao programa de afiliados.
