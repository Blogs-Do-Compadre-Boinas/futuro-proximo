// POST /api/visita — regista uma visita (pageview) com o pais do visitante.
// O pais vem do Cloudflare (request.cf.country). Sem cookies.
const BLOG = 'futuro-proximo';

const BOTS = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|whatsapp|telegrambot|discordbot|slackbot|preview|lighthouse|headless|curl|wget|python-requests|go-http-client|axios|node-fetch|postman/i;

export async function onRequestPost({ request, env }) {
  try {
    const ua = request.headers.get('user-agent') || '';
    if (!ua || BOTS.test(ua)) {
      return new Response(null, { status: 204 });
    }
    const cf = request.cf || {};
    let pais = String(cf.country || 'XX').toUpperCase();
    if (!/^[A-Z]{2}$/.test(pais)) pais = 'XX';
    if (env && env.DB) {
      await env.DB.prepare('INSERT INTO visitas (blog, pais) VALUES (?, ?)').bind(BLOG, pais).run();
    }
  } catch (e) {
    // Uma falha na contagem nunca deve afectar a pagina.
  }
  return new Response(null, { status: 204 });
}

export async function onRequest() {
  return new Response('Metodo nao permitido.', { status: 405, headers: { Allow: 'POST' } });
}
