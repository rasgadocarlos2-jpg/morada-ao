# Como validar um Plus Code no checkout da tua loja online | Morada AO

> Com a biblioteca aberta open-location-code, validas o código do cliente, confirmas que fica em Angola e guardas as coordenadas. Exemplo em JavaScript.

Fonte: https://moradaao.com/blog/validar-plus-code-checkout

---

[MORADA·AO](https://moradaao.com/)

[BLOG](https://moradaao.com/blog) · EMPRESAS

# Como validar um Plus Code no checkout da tua loja online

Um campo Código da morada, umas linhas de código e menos entregas falhadas.

EQUIPA MORADA AO · 16 DE DEZEMBRO DE 2026

RESPOSTA CURTA

Usa a biblioteca aberta open-location-code: verifica se o texto é um código válido e completo, descodifica-o para obter as coordenadas e confirma que fica em Angola. Guarda o código e as coordenadas com a encomenda. Tudo corre no vosso servidor, sem pedidos pagos a APIs externas.

## O campo no formulário

- Rótulo: **Código da morada (Plus Code)**.
- Texto de ajuda: “Ex.: 6F3M576Q+2Q3. Encontra-o na app Morada AO ou no Google Maps.”
- Opcional no início. Torna-se útil quando a equipa de entregas o começa a usar.

## Validação em JavaScript (Node.js)

```js
// npm install open-location-code
const { OpenLocationCode } = require('open-location-code');
const olc = new OpenLocationCode();

function validarCodigoAngola(texto) {
  const codigo = texto.trim().toUpperCase();
  if (!olc.isValid(codigo) || !olc.isFull(codigo)) return null;
  const area = olc.decode(codigo);
  const lat = area.latitudeCenter;
  const lng = area.longitudeCenter;
  // Caixa aproximada de Angola, incluindo Cabinda.
  const emAngola = lat > -18.1 && lat < -4.3 && lng > 11.6 && lng < 24.1;
  return emAngola ? { codigo, lat, lng } : null;
}

validarCodigoAngola('6f3m576q+2q3');
// { codigo: '6F3M576Q+2Q3', lat: -8.83..., lng: 13.28... }
```

## Notas

- **Códigos curtos:** 576Q+2Q Luanda não é um código completo. Pede o completo, ou usa recoverNearest com as coordenadas da cidade se tiveres a certeza da zona.
- **A caixa de Angola é aproximada:** inclui pedaços de países vizinhos. Para rigor, usa o contorno oficial do país.
- **Guarda o código e as coordenadas:** o código para mostrar ao cliente e ao estafeta, as coordenadas para rotas e mapas.
- **Outras linguagens:** o repositório oficial tem implementações em Python, Java, Go, Dart e outras.

## Perguntas frequentes

Isto tem custos?

A biblioteca é gratuita, com licença Apache 2.0. Corre no vosso servidor sem pedidos externos.

E se o cliente escrever o código com espaços ou minúsculas?

O exemplo remove os espaços das pontas e passa para maiúsculas antes de validar.

A Morada AO vai ter uma API?

Estamos a prepará-la. Pede acesso antecipado na página para empresas.

## Fontes

- [Especificação Open Location Code (GitHub, licença Apache 2.0)](https://github.com/google/open-location-code)
- [open-location-code no npm](https://www.npmjs.com/package/open-location-code)
- [Google Cloud: Plus Codes no Place Autocomplete, Place Details e Geocoding](https://cloud.google.com/blog/products/maps-platform/introducing-plus-codes-place-autocomplete-place-details-and-geocoding-help-you-serve-users-everywhere)

## Também te pode interessar

- [**Plus Codes nas entregas: o que a Google Maps Platform permite**](https://moradaao.com/blog/plus-codes-entregas-google-maps-platform)
- [**Código de localização com 11 caracteres: como preencher**](https://moradaao.com/blog/codigo-de-localizacao-11-caracteres)
- [**Como funciona um Plus Code por dentro**](https://moradaao.com/blog/como-funciona-um-plus-code)

## Uma morada para cada lugar.

A Morada AO calcula o código do sítio onde estás e partilha-o por WhatsApp ou SMS. Gratuita, em breve na App Store e no Google Play.

[Avisa-me do lançamento](https://moradaao.com/#registo)
