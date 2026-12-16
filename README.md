<div align="center">

<img src="website/imprensa/icone-app-512.png" width="96" alt="Ícone da Morada AO" />

# Morada AO

**Uma morada para cada lugar em Angola.**

[moradaao.com](https://moradaao.com) · [Kit de imprensa](https://moradaao.com/imprensa) · [Para empresas](https://moradaao.com/empresas) · [Blog](https://moradaao.com/blog)

</div>

---

Em muitos bairros de Angola as ruas não têm nome nem número. A Morada AO dá a qualquer ponto do país um código curto, como `6F3M576Q+2Q3`, com cerca de 3 metros de precisão. O código é gerado pelo GPS do telemóvel, funciona sem rede e pode ser partilhado por WhatsApp, SMS ou QR. Quem recebe o código não precisa de ter a app.

O código é um [Plus Code](https://maps.google.com/pluscodes/) (Open Location Code), um padrão aberto que o Google Maps também reconhece.

<p align="center">
  <img src="loja/play/captura-1.png" width="19%" alt="Ecrã principal com o código da morada" />
  <img src="loja/play/captura-2.png" width="19%" alt="Cartão de partilha com QR" />
  <img src="loja/play/captura-3.png" width="19%" alt="Anatomia do código" />
  <img src="loja/play/captura-4.png" width="19%" alt="Pesquisa de um código recebido" />
  <img src="loja/play/captura-5.png" width="19%" alt="Moradas guardadas" />
</p>

## Estado

| | |
|---|---|
| **Android** | Em testes fechados no Google Play (`com.moradaao.app`) |
| **iOS** | Ainda não publicado |
| **Site** | Publicado em [moradaao.com](https://moradaao.com), com lista de espera |

## O que a app faz

- **Código da tua morada:** é gerado a partir do GPS, sem conta e sem rede.
- **Partilha:** cartão com QR e link do Google Maps, por isso quem recebe não precisa da app.
- **Pesquisa:** cola um código recebido (até dentro de uma mensagem) e vê onde fica.
- **Moradas guardadas:** casa, trabalho, família, mais as recentes.
- **Bairro e cidade:** mostrados por geocodificação inversa (OpenStreetMap/Nominatim).
- **Introdução:** explica o código em três ecrãs e só no fim pede a localização.
- **Tema:** claro e escuro.

## Estrutura

```
client/        App Expo / React Native (TypeScript)
  screens/     Mapa, Pesquisa, Moradas, Definições, Introdução, Permissão
  components/  Cartão de partilha, mapa, modal de guardar, logótipo…
  lib/         plusCodes, geocoding, deeplink, storage, analytics
server/        Express: proxy de geocodificação (/api/geocode) e /api/health
shared/        Esquemas Drizzle + Zod
website/       Site estático em Vercel (moradaao.com)
  blog/        Guias (código postal, entregas, WhatsApp, Plus Codes…)
  en/          Versão em inglês
  imprensa/    Kit de imprensa: logótipos, capturas, ZIP
  api/         Funções serverless (registo na lista de espera)
loja/          Materiais das lojas: ícone, capturas, destaque, textos
docs/          Arquitetura e roadmap
assets/        Ícones e ecrã de arranque da app
```

## Desenvolvimento

Requisitos: Node.js 18+ e npm.

```bash
git clone https://github.com/rasgadocarlos2-jpg/morada-ao.git
cd morada-ao
npm install

npx expo start            # app (Expo Go, emulador ou --web)
npm run server:dev        # backend Express
npm run check:types       # TypeScript
npm run lint
```

### Builds (EAS)

```bash
eas build -p android --profile preview      # APK para testes
eas build -p android --profile production   # AAB para o Google Play
```

### Site

```bash
cd website
vercel deploy --prod
```

O site é HTML estático com `cleanUrls`. Cada página tem uma versão `.md` para agentes de IA, e há um `llms.txt` e um `openapi.json`.

### Analytics (opcional)

PostHog e Firebase só são ativados se as chaves existirem no ambiente. Ver [POSTHOG-SETUP.md](./POSTHOG-SETUP.md) e [FIREBASE-SETUP.md](./FIREBASE-SETUP.md).

## Marca

| | |
|---|---|
| Azul-noite | `#0D1A2A` |
| Laranja | `#EA5D1E` |
| Papel | `#FAFAF7` |
| Tipos | Inter Tight, JetBrains Mono |

Os logótipos e as regras de uso estão em [moradaao.com/imprensa](https://moradaao.com/imprensa).

## Documentação

- [SETUP-MORADA-AO.md](./SETUP-MORADA-AO.md): configuração do ambiente
- [STORE-SUBMISSION.md](./STORE-SUBMISSION.md): publicação nas lojas
- [docs/architecture.md](./docs/architecture.md): arquitetura
- [docs/roadmap.md](./docs/roadmap.md): roadmap
- [PRIVACY.md](./PRIVACY.md), [SECURITY.md](./SECURITY.md), [CONTRIBUTING.md](./CONTRIBUTING.md), [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)

## Contacto

Carlos Rasgado, fundador: [carlosrasgado2005@gmail.com](mailto:carlosrasgado2005@gmail.com)

## Licença

[MIT](./LICENSE.txt)
