// POST /api/estatisticas — devolve total de visitas e visitas por pais.
// Requer a password da area privada (hash na D1 ou secret ESTATISTICAS_PASSWORD).
import { json, verificarAcesso, existeAcesso } from './_util.js';

const BLOG = 'futuro-proximo';

export async function onRequestPost({ request, env }) {
  if (!(await existeAcesso(env, BLOG))) {
    return json({ erro: 'Area privada nao configurada.' }, 503);
  }

  let password = '';
  try {
    const body = await request.json();
    password = String((body && body.password) || '');
  } catch (e) {}

  if (!password || !(await verificarAcesso(env, BLOG, password))) {
    return json({ erro: 'Password incorrecta.' }, 401);
  }

  if (!env.DB) {
    return json({ erro: 'Base de dados indisponivel.' }, 503);
  }

  try {
    const total = await env.DB
      .prepare('SELECT COUNT(*) AS n FROM visitas WHERE blog = ?')
      .bind(BLOG)
      .first();
    const hoje = await env.DB
      .prepare("SELECT COUNT(*) AS n FROM visitas WHERE blog = ? AND date(criado_em) = date('now')")
      .bind(BLOG)
      .first();
    const paises = await env.DB
      .prepare('SELECT pais, COUNT(*) AS n FROM visitas WHERE blog = ? GROUP BY pais ORDER BY n DESC')
      .bind(BLOG)
      .all();

    return json({
      blog: BLOG,
      total: total ? Number(total.n) : 0,
      hoje: hoje ? Number(hoje.n) : 0,
      paises: (paises && paises.results) || [],
    });
  } catch (e) {
    return json({ erro: 'Erro ao ler as estatisticas.' }, 500);
  }
}

export async function onRequest() {
  return json({ erro: 'Metodo nao permitido.' }, 405);
}
