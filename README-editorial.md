# Calendário editorial ErghoPrev

O índice é **/conteudos/**, no domínio www.erghoprev.com.br. Os três artigos anteriores permanecem. A série de 12 guias está em `scripts/blog-series.mjs`. Em 19/11/2026 o primeiro está elegível desde 00h no horário de Brasília. Os 11 seguintes ficam elegíveis às 09h Brasília (12:00 UTC), toda quinta-feira, de 26/11/2026 a 04/02/2027.

Não é um CMS nem um temporizador no navegador. A elegibilidade é avaliada em cada build; o artefato mais recente de produção precisa ser reconstruído após a data. O build omite rotas, capas, cartões e URLs futuras em sitemap e llms.txt. A fonte do repositório público é visível e não deve conter material sob embargo. Antes de reconstruir, confira se a edição esperada já está no ar e se não existe deploy em andamento; em caso afirmativo, não repita. Reimplante apenas a configuração Git da produção main. Confira Vercel READY e a URL ao vivo. Não altere DNS, domínios, orçamento ou analytics.

`npm run check` valida build e HTML, links, datas, sitemap e llms.txt. Para testar a transição local, defina `ERGHOPREV_EDITORIAL_NOW=2026-11-26T11:59:59Z` e depois `2026-11-26T12:00:00Z` (a produção ignora a variável). Ao trabalhar com relatórios técnicos, use exemplos genéricos, fontes vigentes, sem identificar clientes ou afirmar obrigações que não se apliquem a todo cenário.

1. 2026-11-19 — AEP e AET na prática: quando aprofundar a avaliação?
2. 2026-11-26 — Home office: o que observar além da cadeira
3. 2026-12-03 — Ergonomia na expedição: como observar um turno de pico
4. 2026-12-10 — Antes de comprar mesas e cadeiras: um roteiro de teste
5. 2026-12-17 — Do inventário ao plano de ação: como priorizar ergonomia
6. 2026-12-24 — SIPAT e ergonomia: como planejar uma conversa útil
7. 2026-12-31 — Pausas e alternância: trocar de tarefa muda a exigência?
8. 2027-01-07 — Iluminação no escritório: investigue reflexos antes da reforma
9. 2027-01-14 — Mudou o processo? Saiba o que reavaliar em ergonomia
10. 2027-01-21 — Trabalho real: o que observar além da descrição do cargo
11. 2027-01-28 — Laudo, AEP ou AET: como descrever a finalidade do pedido
12. 2027-02-04 — Depois da avaliação: como verificar se a melhoria funcionou
