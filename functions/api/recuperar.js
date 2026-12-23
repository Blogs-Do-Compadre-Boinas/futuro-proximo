// POST /api/recuperar — envia um link de recuperacao para blogscompadreboinas@gmail.com.
import { json, sha256hex } from './_util.js';
import { enviarEmail } from './_email.js';

const BLOG = 'futuro-proximo';
const NOME = 'Futuro Próximo';
const EMAIL = 'blogscompadreboinas@gmail.com';

export async function onRequestPost({ request, env }) {
  if (!env.DB) {
    return json({ erro: 'Base de dados indisponivel.' }, 503);
  }
  try {
    // No maximo um pedido por minuto para cada blog.
    const recente = await env.DB
      .prepare("SELECT id FROM recuperacoes WHERE blog = ? AND criado_em > datetime('now', '-60 seconds') LIMIT 1")
      .bind(BLOG)
      .first();
    if (recente) {
      return json({ erro: 'Ja foi pedido um link ha pouco. Aguarda um minuto.' }, 429);
    }

    await env.DB.prepare("DELETE FROM recuperacoes WHERE expira_em < datetime('now', '-1 day')").run();

    const bytes = crypto.getRandomValues(new Uint8Array(32));
    const token = Array.from(bytes)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const tokenHash = await sha256hex(token);

    await env.DB
      .prepare("INSERT INTO recuperacoes (blog, token_hash, expira_em) VALUES (?, ?, datetime('now', '+20 minutes'))")
      .bind(BLOG, tokenHash)
      .run();

    const origem = new URL(request.url).origin;
    const link = origem + '/estatisticas/?recuperar=' + token;

    const html =
      '<div style="font-family:Arial,Helvetica,sans-serif;max-width:520px;margin:0 auto;padding:24px;background:#0a0f1c;color:#e8eefc;border-radius:14px">' +
      '<h2 style="margin:0 0 12px;color:#ffffff">Recuperar a password</h2>' +
      '<p style="margin:0 0 12px;line-height:1.5">Pediste um link para definir uma nova password da area privada de <strong>' +
      NOME +
      '</strong>.</p>' +
      '<p style="margin:24px 0"><a href="' +
      link +
      '" style="background:#00e5ff;color:#0a0f1c;font-weight:bold;padding:12px 18px;border-radius:10px;text-decoration:none">Definir nova password</a></p>' +
      '<p style="font-size:13px;color:#9fb0c8;line-height:1.5">O link vale 20 minutos e so pode ser usado uma vez. Se nao pediste nada, ignora este email.</p>' +
      '<p style="font-size:12px;color:#9fb0c8;word-break:break-all">Ou copia este endereco: ' +
      link +
      '</p>' +
      '</div>';

    const envio = await enviarEmail(env, {
      to: EMAIL,
      subject: 'Recuperar password — ' + NOME,
      html: html,
    });

    if (!envio.ok) {
      await env.DB.prepare('DELETE FROM recuperacoes WHERE token_hash = ?').bind(tokenHash).run();
      if (envio.erro === 'sem-config') {
        return json(
          { erro: 'O envio de email ainda nao esta configurado. Adiciona RESEND_API_KEY ou BREVO_API_KEY nos secrets do Cloudflare Pages.' },
          503
        );
      }
      return json({ erro: 'Nao foi possivel enviar o email agora. Tenta mais tarde.' }, 502);
    }

    return json({ ok: true, mensagem: 'Enviámos um link para ' + EMAIL + '. O link vale 20 minutos.' });
  } catch (e) {
    return json({ erro: 'Erro ao pedir a recuperacao.' }, 500);
  }
}

export async function onRequest() {
  return json({ erro: 'Metodo nao permitido.' }, 405);
}
