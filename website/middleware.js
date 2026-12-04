// Negociação de conteúdo para agentes: com "Accept: text/markdown" devolve a
// versão Markdown da página. Os browsers continuam a receber HTML.
export const config = {
  matcher: ['/', '/privacidade', '/termos', '/empresas', '/en', '/en/:slug*', '/blog', '/blog/:slug*'],
};

export default async function middleware(request) {
  const accept = request.headers.get('accept') || '';
  if (!/text\/markdown/i.test(accept)) return;

  const url = new URL(request.url);
  const caminho = url.pathname.replace(/\/$/, '');
  const md = caminho === '' ? '/index.md' : caminho === '/blog' || caminho === '/en' ? `${caminho}/index.md` : `${caminho}.md`;

  const resposta = await fetch(new URL(md, url.origin), { headers: { accept: 'text/plain' } });
  if (!resposta.ok) return;

  const texto = await resposta.text();
  return new Response(texto, {
    status: 200,
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      // Estimativa simples: cerca de 4 caracteres por token.
      'x-markdown-tokens': String(Math.ceil(texto.length / 4)),
      vary: 'Accept',
      'cache-control': 'public, max-age=0, must-revalidate',
    },
  });
}
