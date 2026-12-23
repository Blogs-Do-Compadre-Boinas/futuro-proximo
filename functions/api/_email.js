// Envio de email pela API HTTP do Resend ou do Brevo.
// Chaves (secrets do Cloudflare Pages): RESEND_API_KEY ou BREVO_API_KEY.
// Opcional: EMAIL_REMETENTE (email remetente verificado; por defeito usa o do servico).
export async function enviarEmail(env, { to, subject, html }) {
  const resend = (env && env.RESEND_API_KEY) || '';
  const brevo = (env && env.BREVO_API_KEY) || '';
  const remetente = (env && env.EMAIL_REMETENTE) || '';

  try {
    if (resend) {
      const from = 'Compadre Boinas <' + (remetente || 'onboarding@resend.dev') + '>';
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: 'Bearer ' + resend,
        },
        body: JSON.stringify({ from: from, to: [to], subject: subject, html: html }),
      });
      if (r.ok) return { ok: true };
      return { ok: false, erro: 'resend ' + r.status };
    }
    if (brevo) {
      const sender = {
        name: 'Compadre Boinas',
        email: remetente || 'blogscompadreboinas@gmail.com',
      };
      const r = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'api-key': brevo,
        },
        body: JSON.stringify({ sender: sender, to: [{ email: to }], subject: subject, htmlContent: html }),
      });
      if (r.ok) return { ok: true };
      return { ok: false, erro: 'brevo ' + r.status };
    }
  } catch (e) {
    return { ok: false, erro: String(e) };
  }
  return { ok: false, erro: 'sem-config' };
}
