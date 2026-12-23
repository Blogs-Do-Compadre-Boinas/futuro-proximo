// POST /api/password — muda a password (com a actual) ou define uma nova (com token de recuperacao).
import { json, verificarAcesso, hashPassword, sha256hex } from './_util.js';

const BLOG = 'futuro-proximo';

async function guardarPassword(env, nova) {
  const hash = await hashPassword(nova);
  await env.DB
    .prepare(
      "INSERT INTO acessos (blog, hash, actualizado_em) VALUES (?, ?, datetime('now')) ON CONFLICT(blog) DO UPDATE SET hash = excluded.hash, actualizado_em = excluded.actualizado_em"
    )
    .bind(BLOG, hash)
    .run();
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) {
    return json({ erro: 'Base de dados indisponivel.' }, 503);
  }

  let body = {};
  try {
    body = await request.json();
  } catch (e) {}

  const nova = String((body && body.nova) || '');
  if (nova.length < 8) {
    return json({ erro: 'A nova password deve ter pelo menos 8 caracteres.' }, 400);
  }
  if (nova.length > 200) {
    return json({ erro: 'A password e demasiado longa.' }, 400);
  }

  try {
    if (body.token) {
      // Definir nova password com o link enviado por email.
      const tokenHash = await sha256hex(String(body.token));
      const linha = await env.DB
        .prepare(
          "SELECT id FROM recuperacoes WHERE blog = ? AND token_hash = ? AND usado = 0 AND expira_em > datetime('now') ORDER BY id DESC LIMIT 1"
        )
        .bind(BLOG, tokenHash)
        .first();
      if (!linha) {
        return json({ erro: 'Link invalido ou expirado. Pede um novo link.' }, 400);
      }
      await guardarPassword(env, nova);
      await env.DB.prepare('UPDATE recuperacoes SET usado = 1 WHERE blog = ?').bind(BLOG).run();
      return json({ ok: true, mensagem: 'Password alterada. Entra com a nova password.' });
    }

    // Mudar a password com a password actual.
    const atual = String((body && body.atual) || '');
    if (!atual || !(await verificarAcesso(env, BLOG, atual))) {
      return json({ erro: 'Password actual incorrecta.' }, 401);
    }
    await guardarPassword(env, nova);
    return json({ ok: true, mensagem: 'Password alterada.' });
  } catch (e) {
    return json({ erro: 'Erro ao guardar a password.' }, 500);
  }
}

export async function onRequest() {
  return json({ erro: 'Metodo nao permitido.' }, 405);
}
