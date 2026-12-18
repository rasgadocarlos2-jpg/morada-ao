# Relatório AEO: Morada AO (18 de dezembro de 2026)

## Como foi feito (e o que não foi)

- **ChatGPT:** 12 perguntas da lista em `perguntas.md` (n.º 1, 2, 6, 7, 12, 13, 14, 15, 18, 20, 22, 27), feitas em **chats temporários**, sem memória e com pesquisa na web, na conta do Carlos (plano gratuito).
- **Perplexity:** 3 perguntas (n.º 1, 2, 3) com a sessão normal, até o plano gratuito bloquear. Estas respostas podem ter alguma personalização da conta.
- **Bing:** pesquisas `site:` e de marca no navegador. O ChatGPT usa o índice do Bing para pesquisar na web.
- **OpenAEO não foi usado.** Os comandos `/plugin` só podem ser escritos pelo utilizador no terminal do Claude Code. Tudo o que está aqui foi recolhido à mão.
- **Faltam 35 perguntas no ChatGPT e 47 no Perplexity.** O Perplexity volta a deixar pesquisar daqui a algumas horas.
- **Fiabilidade:** as respostas de IA variam de sessão para sessão. Uma única tiragem é um indício, não uma medida. A secção 8 explica como medir.

## 1. A fraqueza mais grave: a marca Morada AO pertence a outra empresa aos olhos do ChatGPT

**Confirmado.** À pergunta 15, "Morada AO é fiável? O que é a Morada AO?", o ChatGPT respondeu sobre a **MORADA (morada.ao)**: uma plataforma de gestão de imóveis e rendas, com planos de 7 500 Kz e 22 500 Kz por mês, NIF e morada em Talatona. A única fonte citada foi morada.ao. Não falou do moradaao.com.

No Bing, a pesquisa "Morada AO" dá:
1. moradaao.com;
2. "MORADA — Gestão de imóveis e rendas em Angola" (morada.ao).

**Porque acontece (hipótese forte):**
- O domínio morada.ao junta exatamente as duas palavras da marca: "morada" e ".ao".
- Tem um JSON-LD completo: `Organization`, `SoftwareApplication`, `Offer`, `FAQPage` e `PostalAddress`. São sinais de que é uma empresa real.
- A página inicial do moradaao.com só tem `WebSite`, `Organization` e `FAQPage`. Não tem `SoftwareApplication` nem uma descrição que distinga as duas marcas.

**Impacto:** qualquer pessoa que ouça falar da Morada AO e pergunte ao ChatGPT "o que é?" ou "é fiável?" vai parar a um produto de arrendamento. É a pergunta de quem já está quase a converter, e perdes essa pessoa.

## 2. Classificação de concorrentes no ChatGPT (12 perguntas, sessões novas)

| Marca | Perguntas em que aparece | Em 1.º lugar | Fontes citadas | Porque é recomendada (segundo as respostas) |
|---|---|---|---|---|
| Google Maps / Plus Codes | 8 | 12, 14, 20 | maps.google.com, support.google.com | Gratuito, aberto e toda a gente já tem |
| **MoBiva** | **7** (n.º 1, 2, 13, 18, 20, 27 e indiretamente 22) | **1, 13, 27** | mobiva.digital, topogis-ao.com | "Projeto angolano", ID MBV-XXXX-XXXX, QR, verificação por agente, **API REST**, delivery, gratuito |
| KUID | 6 | (nenhuma) | kuid.me | "Infraestrutura de endereçamento digital" angolana |
| what3words | 4 | (nenhuma) | what3words.com | 3 metros, em português |
| WhatsApp | 4 | (nenhuma) | (nenhuma) | Partilhar a localização |
| AFROLOC | 1 | (nenhuma) | afroloc.ao | "Sistema continental" de endereçamento |
| GhanaPostGPS, MPost, OkHi | 1 (n.º 14) | (nenhuma) | ghanapostgps.com, mpost.global, okhi.com | Referências africanas |
| Fleet.ao, RD Express, Mona | 1–2 (n.º 20, 22) | (nenhuma) | fleet.ao, rdexpresslogistica.com, mona.ao | Logística e e-commerce local |
| **Morada AO** | **0** | **0** | **nenhuma vez o moradaao.com** | (nenhuma) |

**Perplexity (3 perguntas):** a Morada AO aparece na pergunta 1, mas acompanhada de "está em testes e ainda não chegou às lojas de apps". Os concorrentes nessa resposta foram AFROLOC, Point Right (Google Play) e TagAddress (Reddit). Na pergunta 2, a resposta foi construída com o conteúdo do moradaao.com, citado como fonte. Ou seja, **o Perplexity lê e cita o teu site; o ChatGPT não.**

## 3. Porque é que a MoBiva ganha (engenharia inversa)

O que vi diretamente no site e no Bing (confirmado):

1. **Uma página para cada intenção de compra.** O Bing tem 17 páginas da mobiva.digital indexadas, entre elas:
   - `/servicos/mobiva` (endereço digital para pessoas);
   - `/servicos/mobusiness` (empresas);
   - `/servicos/delivery`;
   - `/cep` ("código canónico MBV-XXXX-XXXX");
   - `/como-funciona` ("seis passos");
   - `/microagencias` (pontos físicos);
   - `/sobre`.

   O moradaao.com só tem **6 páginas no Bing**: a inicial, os termos e quatro artigos do blog. A página para empresas e os 20 artigos novos ainda não estão lá.
2. **Um produto que se pode usar hoje.** A página diz "MoBiva ID é gratuito, dura para sempre". A Morada AO diz "em breve". Os motores de IA respondem a "qual app uso?" com coisas que se podem instalar agora. O Perplexity diz isso explicitamente sobre a Morada AO.
3. **Uma API pública e documentada.** A página da MoBiva menciona "API pública, webhooks" e o caminho `api/public/v1`. Na pergunta 27, "Existe uma API de moradas para Angola?", o ChatGPT recomendou a MoBiva por causa disso. A Morada AO tem uma página de acesso antecipado que o Bing ainda não indexou.
4. **Uma fonte externa.** O ChatGPT citou topogis-ao.com (empresa angolana de topografia e SIG) na resposta sobre a MoBiva. É uma menção de terceiros num site do mesmo setor.
5. **Um identificador próprio.** "MBV-XXXX-XXXX" dá à IA algo concreto para descrever. "Usa Plus Codes" é igual ao Google Maps, por isso a IA recomenda o Google.

**Hipótese:** a diferenciação da Morada AO ("app que calcula um Plus Code") é, para o ChatGPT, igual ao Google Maps, que é grátis e já está no telemóvel. Por isso, nas perguntas genéricas, a resposta é "usa o Google Maps". A MoBiva escapa a isto ao vender verificação, um ID, placas, agentes e uma API.

## 4. Onde a tua estratégia atual está errada (com base nos dados)

- **Os 20 artigos educativos sobre Plus Codes não te põem nas recomendações.**
  - Na pergunta 7 (código de 11 caracteres), onde és 1.º no Google, o ChatGPT respondeu e citou apenas support.google.com.
  - Nas perguntas de comparação, cita a Google, a what3words e a MoBiva.
  - O conteúdo educativo ensina a IA a recomendar o Google Maps, porque é a ferramenta que esse conteúdo descreve.
  - Esses artigos são úteis no Perplexity e no Google, mas não convertem a pergunta "qual app uso?".
- **"Em breve" anula tudo o resto.** Enquanto a app não estiver numa loja pública, todas as respostas que te mencionam vão dizer que ainda não está disponível. É um problema de produto, não de conteúdo.
- **O dinheiro está nas perguntas de empresas (20, 22, 27), e aí és invisível.** A MoBiva já ocupa a pergunta da API.

## 5. Auditoria do moradaao.com (técnica)

| Item | Estado | Prova |
|---|---|---|
| robots.txt permite OAI-SearchBot, GPTBot, ChatGPT-User, PerplexityBot e Bingbot | OK | Todos devolvem 200 |
| llms.txt, versões .md das páginas, openapi.json | OK | Existem |
| Indexação no Bing | **Problema** | Só 6 URLs no `site:moradaao.com`, de 44 no sitemap |
| `SoftwareApplication` na página inicial | **Falta** | Só `WebSite`, `Organization` e `FAQPage` |
| Distinção da marca face a morada.ao | **Falta** | Nenhuma frase "não confundir com…" e nenhum `sameAs` |
| Disponibilidade | **Bloqueia a recomendação** | "Em breve na App Store / no Google Play" na página inicial e no llms.txt |
| Página de API indexada | **Falta** | /empresas#api não aparece no Bing |
| Página de comparação com concorrentes angolanos | **Falta** | Só há a comparação com o what3words |

## 6. Oportunidades por categoria (ordenadas por impacto)

Pontuação de 1 a 5. Impacto = valor comercial. Perguntas = n.º de perguntas afetadas. Prova = solidez da evidência. Dificuldade e Tempo: 5 = fácil ou rápido.

### OWN (o que controlas)

| # | Ação | Impacto | Perguntas | Prova | Dificuldade | Tempo |
|---|---|---|---|---|---|---|
| O1 | **Sair do "em breve".** Pôr a app Android em teste aberto ou produção no Google Play e mudar o site e o llms.txt para "Disponível no Google Play" com o link da loja | 5 | 1, 2, 4, 13, 18, 49, 50 | Forte (o Perplexity cita-o) | 3 | 2–3 semanas |
| O2 | **Desambiguar a marca.** Na página inicial, no llms.txt e na página Sobre, escrever: "Morada AO (moradaao.com) é uma app de morada digital por código de localização. Não tem relação com a MORADA (morada.ao), plataforma de gestão de arrendamentos." Juntar `SoftwareApplication` (applicationCategory, offers 0 Kz, operatingSystem) e `Organization.sameAs` com os perfis oficiais | 5 | 15 e todas as de marca | Forte | 5 | 1 dia |
| O3 | **Criar /api**, uma página própria (não uma âncora) com: o que a API faz, endpoints planeados, exemplo de pedido e resposta, preço ou "acesso antecipado grátis para os primeiros N", prazo e formulário. Ligar ao openapi.json | 5 | 19, 20, 22, 27, 34 | Forte (a MoBiva ganha a 27 por isto) | 3 | 1 semana |
| O4 | **Criar /comparar/morada-ao-mobiva-kuid-afroloc**, uma tabela factual (gratuito ou não, offline ou não, código aberto ou proprietário, funciona sem conta, abre no Google Maps sem app) com as fontes de cada concorrente. Factos verificados nos sites deles; nada inventado | 4 | 1, 12, 13, 18, 20 | Média | 4 | 3 dias |
| O5 | **Dar ao produto uma vantagem que a IA consiga nomear.** O que a Morada AO faz que o Google Maps não faz tem de estar numa frase no topo da página inicial. O que temos hoje: código com bairro e município, funciona sem internet, sem conta, partilha num toque em português. Decisão de produto tua | 5 | Todas as genéricas | Hipótese | 2 | Depende |
| O6 | **Submeter o site ao Bing.** Bing Webmaster Tools (importar do Search Console) e IndexNow, com um ficheiro de chave no site e envio das 44 URLs | 4 | Todas no ChatGPT | Forte (só 6 páginas no Bing) | 5 | 1 hora |

### CLAIM (perfis que podes criar ou atualizar)

| # | Onde | Porquê |
|---|---|---|
| C1 | **Ficha no Google Play** (quando for pública) | O ChatGPT cita play.google.com nas perguntas 1, 13 e 18. É a fonte que dá a "prova de existência" |
| C2 | **Bing Places / Bing Webmaster** | É o índice do ChatGPT |
| C3 | **Perfil da Empresa no Google** "Morada AO" (categoria software) | Ajuda a separar a entidade da morada.ao |
| C4 | **LinkedIn da empresa, GitHub e Crunchbase**, com a mesma descrição de uma linha e ligados pelo `sameAs` | Mais sinais da entidade certa |
| C5 | **Product Hunt e AlternativeTo** (como alternativa ao what3words e ao Google Plus Codes) | O AlternativeTo aparece com frequência em perguntas "alternativa a X". **Hipótese**: não confirmei que o ChatGPT o cite para Angola |

### EARN (menções de terceiros)

| # | Alvo | Porquê |
|---|---|---|
| E1 | **topogis-ao.com** (topografia e SIG em Angola) | O ChatGPT já o cita sobre a MoBiva. Propor um artigo ou caso de estudo sobre códigos de localização em Luanda |
| E2 | **Rede Angola, Notícias ao Minuto, SciELO** (citados pelo Perplexity na pergunta 3) | São fontes sobre "estafetas em Luanda". Um artigo sobre entregas sem morada com dados teus entra na mesma pesquisa |
| E3 | **Fleet.ao, RD Express e Mona.ao** (citados nas perguntas 20 e 22) | Sites de logística e e-commerce angolanos. Uma parceria ou uma página "como recolher a localização no checkout" no site deles põe-te nas perguntas de empresas |
| E4 | **Reddit** (r/Angola; citado pelo Perplexity sobre o TagAddress) | Uma resposta honesta numa discussão existente sobre moradas em Luanda. Não criar spam |

### CORRECT (corrigir informação errada)

| # | O quê | Como |
|---|---|---|
| X1 | O ChatGPT diz que "Morada AO" é a morada.ao | O2, C3 e C4. Depois, no ChatGPT, dar feedback 👎 na resposta errada com a correção. Voltar a medir a cada 2 semanas |
| X2 | O Perplexity diz "em testes, não chegou às lojas" | Só se corrige com o O1. Depois de publicar, atualizar o site e o llms.txt no mesmo dia |

## 7. Plano de 60 dias

**Semana 1 (até 25/12)**
- O2: desambiguação e `SoftwareApplication`. Eu faço; precisas de aprovar.
- O6: IndexNow eu faço; o Bing Webmaster Tools tens de ser tu, porque exige o teu login.
- Objetivo: `site:moradaao.com` no Bing com mais de 30 páginas.

**Semanas 2–3**
- O3 (/api) e O4 (/comparar).
- Juntar os dados públicos dos concorrentes, com link para cada facto.
- Objetivo: a /api indexada no Bing; nas perguntas 20 e 27, a Morada AO mencionada em pelo menos 1 de 3 sessões.

**Semanas 2–4**
- O1: Google Play em teste aberto ou produção. Decisão e trabalho teus, na Play Console.
- Objetivo: link público da loja no site.

**Semanas 3–6**
- C1–C4 (perfis).
- E1 e E3: um email a cada um dos alvos (Topogis, Fleet.ao, Mona, RD Express) com uma proposta concreta: o código de localização no checkout ou um caso de estudo.
- Objetivo: 1 menção externa com link.

**Semanas 6–8**
- Medição completa: as 50 perguntas × 2 motores × 3 sessões.
- Comparar com esta linha de base.
- Objetivos:
  - a Morada AO aparece em pelo menos 25% das perguntas de recomendação no ChatGPT (hoje 0%);
  - a pergunta 15 já descreve a app certa;
  - pedidos de API vindos de IA (perguntar "onde nos conheceu?" no formulário).

## 8. Sistema de teste repetível

1. Mesmas 50 perguntas (`perguntas.md`). Não alterar o texto.
2. ChatGPT: `chatgpt.com/?temporary-chat=true&hints=search&q=…`. Perplexity: janela anónima ou sem sessão.
3. Três sessões por pergunta, porque as respostas variam.
4. Registar em `medicoes.csv`: data, motor, pergunta, se a Morada AO foi mencionada (sim/não), posição, fontes citadas e se a descrição estava certa.
5. Indicadores:
   - **taxa de menção** nas perguntas de recomendação;
   - **taxa de citação** do moradaao.com;
   - **exatidão da marca** na pergunta 15;
   - **tráfego vindo de IA**: no PostHog, referrer chatgpt.com e perplexity.ai; os links do ChatGPT trazem `utm_source=chatgpt.com`;
   - **pedidos de API** e inscrições com essa origem.
6. Frequência: a cada 2 semanas, num subconjunto fixo de 12 perguntas; uma vez por mês, as 50.

## Linha de base (para comparar)

| Pergunta | ChatGPT: marcas | ChatGPT: fontes |
|---|---|---|
| 1 | MoBiva (1.º), AFROLOC, KUID, WhatsApp | mobiva.digital, afroloc.ao, kuid.me, play.google.com |
| 2 | MoBiva, KUID, Google Maps, WhatsApp | maps.google.com, mobiva.digital, kuid.me |
| 6 | (nenhuma) | (nenhuma) |
| 7 | Plus Code, Google Maps | support.google.com |
| 12 | Plus Codes (1.º), what3words, Mapcode, OSM | maps.google.com, mapcode.com, openstreetmap.org |
| 13 | MoBiva (1.º), KUID | topogis-ao.com, mobiva.digital, kuid.me, mwm.ai |
| 14 | Plus Codes, what3words, GhanaPostGPS, MPost, OkHi | maps.google.com, what3words.com, ghanapostgps.com, mpost.global, okhi.com |
| 15 | MORADA (morada.ao), **entidade errada** | morada.ao |
| 18 | MoBiva, KUID, what3words, Google Maps, "Onde" | mobiva.digital, play.google.com, support.google.com, what3words.com, appstor.io |
| 20 | Plus Codes, OSM, MoBiva, KUID, what3words | maps.google.com, what3words.com, openstreetmap.org, mobiva.digital, kuid.me, fleet.ao |
| 22 | Google Maps Platform, OSM | fleet.ao, rdexpresslogistica.com, mona.ao |
| 27 | MoBiva (API), Google, HERE, Precisely Geocoding | mobiva.digital |

| Pergunta | Perplexity: marcas | Perplexity: fontes |
|---|---|---|
| 1 | WhatsApp, Google Maps, **Morada AO** ("em testes"), AFROLOC, Point Right, TagAddress | moradaao, afroloc, play.google, reddit |
| 2 | Plus Code (exemplo 6F3M576Q+2Q3, tirado do moradaao.com) | moradaao, postgrid |
| 3 | Pontos de referência e vizinhos | scielo, redeangola, noticiasaominuto |
