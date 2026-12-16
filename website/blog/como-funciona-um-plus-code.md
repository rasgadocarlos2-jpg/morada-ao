# Como funciona um Plus Code por dentro | Morada AO

> Cada par de caracteres divide a área anterior em 400 partes. Vê como 6F3M576Q+2Q3 vai do continente até à porta, com os tamanhos de cada nível.

Fonte: https://moradaao.com/blog/como-funciona-um-plus-code

---

[MORADA·AO](https://moradaao.com/)

[BLOG](https://moradaao.com/blog) · TÉCNICO

# Como funciona um Plus Code por dentro

Um Plus Code é uma morada feita de zooms sucessivos sobre a grelha da Terra.

EQUIPA MORADA AO · 16 DE DEZEMBRO DE 2026

RESPOSTA CURTA

Um Plus Code divide o mundo numa grelha de latitude e longitude. Os dois primeiros caracteres escolhem uma célula de 20 por 20 graus; cada par seguinte divide essa célula em 20 por 20, até chegar a uma área de cerca de 14 metros. Um 11.º carácter, opcional, divide essa área outra vez e baixa para cerca de 3 metros.

## Os níveis do código

Exemplo: 6F3M576Q+2Q3, um ponto em Luanda. Os tamanhos são a altura aproximada de cada célula.

|  |  |
| --- | --- |
| 6F | Cerca de 2 200 km. Uma célula de 20 por 20 graus que inclui Angola. |
| 6F3M | Cerca de 110 km. Uma célula de 1 grau. |
| 6F3M57 | Cerca de 5,5 km. Um pedaço de cidade. |
| 6F3M576Q+ | Cerca de 275 m. Um quarteirão. |
| 6F3M576Q+2Q | Cerca de 14 m. Uma casa ou um lote. |
| 6F3M576Q+2Q3 | Cerca de 3 m. A porta. |

## Latitude e longitude intercaladas

Em cada par, o primeiro carácter é da latitude (norte e sul) e o segundo da longitude (este e oeste). Por isso cada par desce um nível nas duas direções ao mesmo tempo.

## Porque o + está ali

O sinal + fica sempre depois do 8.º carácter. Serve para reconhecer o código à primeira vista e para saber onde cortar quando se encurta. Os códigos de áreas grandes usam 0 como enchimento, por exemplo 6F3M0000+, mas os códigos que usas para uma casa nunca têm 0.

## O último carácter é diferente

Até ao 10.º carácter, cada nível divide a área em 20 por 20. O 11.º divide a área de 14 metros numa grelha de 4 por 5, por isso a precisão passa para cerca de 3 metros. A Morada AO usa sempre este 11.º carácter.

## Um padrão aberto

O algoritmo é publicado pela Google com licença Apache 2.0 e há bibliotecas para muitas linguagens. Qualquer sistema pode calcular e ler Plus Codes sem pedir autorização nem pagar.

## Perguntas frequentes

Porque é que o código começa sempre por 6F em Luanda?

Porque os dois primeiros caracteres indicam uma célula de 20 por 20 graus, e Luanda inteira cabe na mesma célula. Em grande parte de Angola o código começa por 6F, 5G, 6G ou 5F, conforme a zona.

Os quadrados têm todos o mesmo tamanho?

Em graus, sim. Em metros, a largura encolhe à medida que te afastas do equador. Em Angola, perto do equador, a diferença é pequena.

Quem inventou os Plus Codes?

A Google publicou o Open Location Code em 2015 como projeto de código aberto. Plus Codes é o nome que a Google usa no Google Maps.

## Fontes

- [Especificação Open Location Code (GitHub, licença Apache 2.0)](https://github.com/google/open-location-code)
- [Google: a tecnologia dos Plus Codes](https://maps.google.com/pluscodes/technology/)
- [Google Open Source Blog, abril de 2015: Open Location Code](https://opensource.googleblog.com/2015/04/open-location-code-addresses-for.html)

## Também te pode interessar

- [**O que é um Plus Code e como abri-lo no Google Maps**](https://moradaao.com/blog/o-que-e-um-plus-code)
- [**Porque é que os Plus Codes não têm vogais**](https://moradaao.com/blog/porque-o-plus-code-nao-tem-vogais)
- [**Código de localização com 11 caracteres: como preencher**](https://moradaao.com/blog/codigo-de-localizacao-11-caracteres)

## Uma morada para cada lugar.

A Morada AO calcula o código do sítio onde estás e partilha-o por WhatsApp ou SMS. Gratuita, em breve na App Store e no Google Play.

[Avisa-me do lançamento](https://moradaao.com/#registo)
