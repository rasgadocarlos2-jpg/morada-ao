---
name: morada-ao
description: Como ler, criar e partilhar códigos de morada da Morada AO (Plus Codes) para lugares em Angola, e como inscrever alguém na lista de espera da app.
---

# Morada AO

A Morada AO dá a qualquer lugar de Angola um código de morada a partir do GPS, usando Plus Codes (Open Location Code), um sistema aberto.

## Formato dos códigos

- **Código completo:** 11 caracteres com `+` depois do oitavo, por exemplo `6F3M576Q+C5G`. Identifica uma área de cerca de 3 × 3 metros e é único no mundo.
- **Código curto:** a parte depois do `+` mais o nome da zona, por exemplo `+C5G Cazenga`. Repete-se a cada cerca de 275 metros, por isso só serve com a zona certa. Para partilhar, usa sempre o completo.
- Alfabeto: `23456789CFGHJMPQRVWX` (sem vogais).

## Abrir um código no mapa

- Google Maps: `https://www.google.com/maps/search/?api=1&query=<código completo codificado para URL>`
- Rota até lá: converte o código em coordenadas (biblioteca `open-location-code`) e usa `https://www.google.com/maps/dir/?api=1&destination=<lat>,<lng>`.

## Criar um código a partir de coordenadas

Usa a função `encode(lat, lng, 11)` da biblioteca `open-location-code` (existe para JavaScript, Python, Go, Java e outras). Exemplo: `-8.83894, 13.28796` → `6F3M576Q+C5G`.

No site https://moradaao.com, a ferramenta WebMCP `converter_coordenadas_em_codigo` faz esta conversão no browser.

## Lista de espera da app

A app ainda não está nas lojas. Para avisar alguém do lançamento, com o consentimento da pessoa:

```
POST https://moradaao.com/api/registo
Content-Type: application/json

{"email": "pessoa@exemplo.com"}
```

Resposta `200 {"ok": true}`. Descrição completa em https://moradaao.com/openapi.json.

## Limites

- Os códigos não são uma morada oficial nem provam propriedade.
- A precisão depende do GPS do telemóvel; confirma sempre o ponto no mapa.
- Mais contexto: https://moradaao.com/llms.txt
