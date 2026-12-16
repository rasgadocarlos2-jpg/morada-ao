// Pedido de acesso antecipado à API (segmento Resend "Morada AO - API (acesso antecipado)").
// Guarda o contacto e envia um aviso para a equipa com o nome da empresa e o uso previsto.
const SEGMENTO = '0b01bac8-5ae4-4c67-8ab7-c5a7966b96d7';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const limpar = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : '');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido' });

  const { email, organizacao, uso, site } = req.body || {};
  // Campo escondido: só robôs o preenchem.
  if (site) return res.status(200).json({ ok: true });
  if (typeof email !== 'string' || email.length > 254 || !EMAIL.test(email.trim())) {
    return res.status(400).json({ erro: 'Email inválido' });
  }
  const mail = email.trim().toLowerCase();
  const org = limpar(organizacao, 120);
  const para = limpar(uso, 1000);
  if (!org) return res.status(400).json({ erro: 'Falta o nome da empresa' });

  const auth = { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' };

  const r = await fetch('https://api.resend.com/contacts', {
    method: 'POST',
    headers: auth,
    body: JSON.stringify({ email: mail, first_name: org, unsubscribed: false, segments: [{ id: SEGMENTO }] }),
  });
  if (!r.ok) {
    const texto = await r.text();
    if (!(r.status === 409 || /already exists/i.test(texto))) {
      console.error('resend contacto', r.status, texto);
      return res.status(502).json({ erro: 'Não foi possível registar' });
    }
  }

  // O aviso é um extra: se falhar, o pedido já ficou guardado.
  try {
    const a = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: auth,
      body: JSON.stringify({
        from: 'Morada AO <avisos@moradaao.com>',
        to: ['carlosrasgado2005@gmail.com'],
        reply_to: mail,
        subject: `Pedido de acesso à API: ${org}`,
        text: `Empresa: ${org}\nEmail: ${mail}\n\nPara que a usaria:\n${para || '(não indicou)'}\n`,
      }),
    });
    if (!a.ok) console.error('resend aviso', a.status, await a.text());
  } catch (e) {
    console.error('resend aviso', e);
  }

  return res.status(200).json({ ok: true });
};
