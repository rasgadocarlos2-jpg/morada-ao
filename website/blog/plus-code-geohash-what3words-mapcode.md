# Plus Code, Geohash, what3words e Mapcode: comparação | Morada AO

> Quatro formas de transformar uma posição num código. Comparamos licença, formato, precisão e facilidade de ditar, com o que dizem os estudos.

Fonte: https://moradaao.com/blog/plus-code-geohash-what3words-mapcode

---

[MORADA·AO](https://moradaao.com/)

[BLOG](https://moradaao.com/blog) · TÉCNICO

# Plus Code, Geohash, what3words e Mapcode: comparação

Todos resolvem o mesmo problema. Fazem-no de maneiras diferentes.

EQUIPA MORADA AO · 16 DE DEZEMBRO DE 2026

RESPOSTA CURTA

Os quatro sistemas transformam coordenadas num código curto. Os Plus Codes e o Geohash são abertos e usam letras e algarismos. O what3words usa três palavras e é proprietário. O Mapcode depende do território e tem algoritmos patenteados. Um estudo de 2018 deu vantagem ao what3words na facilidade de memorizar; os Plus Codes ganham por serem abertos e por abrirem diretamente no Google Maps.

## Lado a lado

|  |  |
| --- | --- |
| Plus Code | 6F3M576Q+2Q3. Licença Apache 2.0. Cerca de 14 m com 10 caracteres, cerca de 3 m com 11. Abre no Google Maps. |
| Geohash | Letras e algarismos em base 32. Domínio público. Muito usado em bases de dados; pouco usado por pessoas. |
| what3words | Três palavras para quadrados de 3 metros. Sistema proprietário. Disponível em várias línguas. |
| Mapcode | Código curto que depende do território (país ou região). Algoritmos patenteados e marca registada; o código-fonte é publicado com licença Apache 2.0. |

## O que dizem os estudos

- Um artigo publicado pela Springer em 2018 comparou o Geohash, o Open Location Code e o what3words. Concluiu que o what3words tem vantagens no formato, nos erros, na facilidade de memorizar e no suporte de várias línguas.
- Um estudo publicado no arXiv em 2023 analisou o algoritmo do what3words em detalhe. É uma leitura útil para quem avalia o sistema para usos críticos.
- A wiki do OpenStreetMap mantém uma página para comparar sistemas globais de geocodificação com os mesmos lugares de teste.

## Porque a Morada AO usa Plus Codes

- **Aberto:** qualquer empresa ou serviço público pode usar e validar códigos sem licença.
- **Google Maps:** quem recebe abre o código numa app que quase toda a gente já tem.
- **Hierárquico:** o início do código diz a zona, o que ajuda a perceber erros grandes.
- **Offline:** o código calcula-se no telemóvel, sem servidor.

Para uma comparação prática, pensada para quem envia a morada, vê o artigo [Morada AO, what3words ou Plus Code](https://moradaao.com/blog/morada-ao-what3words-ou-plus-code).

## Perguntas frequentes

Qual é o mais preciso?

O what3words e o Plus Code de 11 caracteres andam ambos à volta de 3 metros. O Geohash e o Mapcode podem chegar a precisões semelhantes com mais caracteres.

Qual é o mais fácil de ditar?

Palavras costumam ser mais fáceis de dizer, mas podem ser mal ouvidas ou ter palavras parecidas. Códigos sem vogais evitam palavras, mas obrigam a soletrar.

Posso converter entre sistemas?

Sim, passando pelas coordenadas: o código dá a latitude e a longitude, e estas dão o código no outro sistema. O what3words exige a sua API.

## Fontes

- [Especificação Open Location Code (GitHub, licença Apache 2.0)](https://github.com/google/open-location-code)
- [Springer, 2018: comparação entre Geohash, Open Location Code e what3words](https://rd.springer.com/content/pdf/10.1007%2Fs41651-018-0014-x.pdf)
- [arXiv, 2023: avaliação do what3words](https://arxiv.org/pdf/2308.16025)
- [OpenStreetMap Wiki: Comparing Global Geocoding Solutions](https://wiki.openstreetmap.org/wiki/Comparing_Global_Geocoding_Solutions)
- [Fulcrum: comparar sistemas de moradas e coordenadas](https://www.fulcrumapp.com/blog/comparing-address-and-coordinate-systems/)

## Também te pode interessar

- [**Morada AO, what3words ou Plus Code: qual usar**](https://moradaao.com/blog/morada-ao-what3words-ou-plus-code)
- [**Coordenadas GPS ou Plus Code: qual usar em Angola**](https://moradaao.com/blog/coordenadas-gps-ou-plus-code)
- [**Como funciona um Plus Code por dentro**](https://moradaao.com/blog/como-funciona-um-plus-code)

## Uma morada para cada lugar.

A Morada AO calcula o código do sítio onde estás e partilha-o por WhatsApp ou SMS. Gratuita, em breve na App Store e no Google Play.

[Avisa-me do lançamento](https://moradaao.com/#registo)
