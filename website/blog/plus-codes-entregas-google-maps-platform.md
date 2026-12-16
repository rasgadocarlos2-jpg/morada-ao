# Plus Codes nas entregas: o que a Google Maps Platform permite | Morada AO

> A Geocoding API, o Place Autocomplete e o Place Details aceitam Plus Codes. Vê o que isso permite numa app de entregas e o que a resposta traz.

Fonte: https://moradaao.com/blog/plus-codes-entregas-google-maps-platform

---

[MORADA·AO](https://moradaao.com/)

[BLOG](https://moradaao.com/blog) · EMPRESAS

# Plus Codes nas entregas: o que a Google Maps Platform permite

Para equipas técnicas de lojas online, logística e entregas.

EQUIPA MORADA AO · 16 DE DEZEMBRO DE 2026

RESPOSTA CURTA

A Google Maps Platform aceita Plus Codes na pesquisa e na geocodificação: um código enviado como morada devolve um resultado completo, com as coordenadas e o código em duas formas, o código global (6F3M576Q+2Q) e o código composto, com o nome do lugar. O Place Autocomplete e o Place Details também os reconhecem. Segundo a Google, um código típico representa uma área de cerca de 13 por 13 metros.

## O que muda numa app de entregas

- **Campo de morada:** o cliente pode escrever o Plus Code e o Place Autocomplete reconhece-o.
- **Geocodificação:** o código vira coordenadas sem tradução manual.
- **Navegação:** as coordenadas vão diretamente para o Google Maps ou para o sistema de rotas.

## As duas formas do código

|  |  |
| --- | --- |
| Código global | 6F3M576Q+2Q. Funciona sozinho em qualquer sítio. |
| Código composto | 576Q+2Q Luanda. Código curto com o nome de um lugar de referência. |

Para guardar na base de dados, usa sempre o código global: não depende de nomes de lugares, que podem mudar.

## Sem a Google Maps Platform

Não é obrigatório usar as APIs da Google. O padrão é aberto e há bibliotecas gratuitas para validar e converter códigos no vosso próprio sistema, sem custos por pedido. Vê o guia [Como validar um Plus Code no checkout](https://moradaao.com/blog/validar-plus-code-checkout).

## A Morada AO para empresas

Estamos a preparar uma API para empresas em Angola: código para local, validação no checkout e, mais tarde, moradas confirmadas com indicações de chegada. [Pede acesso antecipado](https://moradaao.com/empresas#api).

## Perguntas frequentes

A Google Maps Platform é paga?

Sim, as APIs da Google Maps Platform são pagas por utilização, com as condições que a Google publica. Confirma os preços atuais no site da Google.

Preciso da API para abrir um código no telemóvel do estafeta?

Não. O Google Maps abre o código diretamente na pesquisa.

Que precisão tem o código?

Com 10 caracteres, cerca de 14 metros. Com 11, cerca de 3 metros.

## Fontes

- [Google Cloud: entregas para pessoas e locais sem morada tradicional](https://cloud.google.com/blog/products/maps-platform/how-enable-deliveries-people-and-places-without-traditional-addresses/)
- [Google Cloud: Plus Codes no Place Autocomplete, Place Details e Geocoding](https://cloud.google.com/blog/products/maps-platform/introducing-plus-codes-place-autocomplete-place-details-and-geocoding-help-you-serve-users-everywhere)
- [Google Maps Platform: referência do objeto PlusCode](https://developers.google.com/maps/documentation/geocoding/reference/rest/v4/PlusCode)
- [Especificação Open Location Code (GitHub, licença Apache 2.0)](https://github.com/google/open-location-code)

## Também te pode interessar

- [**Como validar um Plus Code no checkout da tua loja online**](https://moradaao.com/blog/validar-plus-code-checkout)
- [**Morada digital para negócios: como pôr a tua no cartão, no Instagram e no WhatsApp**](https://moradaao.com/blog/morada-digital-para-negocios)
- [**Entrega de comida sem nome de rua em Angola**](https://moradaao.com/blog/entrega-de-comida-sem-nome-de-rua)

## Uma morada para cada lugar.

A Morada AO calcula o código do sítio onde estás e partilha-o por WhatsApp ou SMS. Gratuita, em breve na App Store e no Google Play.

[Avisa-me do lançamento](https://moradaao.com/#registo)
