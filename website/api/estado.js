// Estado do serviço, para agentes e monitorização (application/health+json).
module.exports = (req, res) => {
  res.setHeader('Content-Type', 'application/health+json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).send(JSON.stringify({ status: 'pass', service: 'moradaao.com', time: new Date().toISOString() }));
};
