// Utilitarios partilhados pelos endpoints de estatisticas e de acesso.
export function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

// Comparacao em tempo constante (via SHA-256) para nao revelar a password.
export async function iguais(a, b) {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(String(a))),
    crypto.subtle.digest('SHA-256', enc.encode(String(b))),
  ]);
  const ua = new Uint8Array(ha);
  const ub = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < ua.length; i++) diff |= ua[i] ^ ub[i];
  return diff === 0;
}

function b64(u8) {
  let s = '';
  for (const x of u8) s += String.fromCharCode(x);
  return btoa(s);
}

function deB64(s) {
  const bin = atob(s);
  const u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return u8;
}

export async function sha256hex(texto) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(texto)));
  return Array.from(new Uint8Array(buf))
    .map((x) => x.toString(16).padStart(2, '0'))
    .join('');
}

const ITERACOES = 10000;

export async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const chave = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(String(password)),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: ITERACOES, hash: 'SHA-256' },
    chave,
    256
  );
  return 'pbkdf2$' + ITERACOES + '$' + b64(salt) + '$' + b64(new Uint8Array(bits));
}

export async function verificarPassword(password, guardado) {
  if (!guardado || !String(guardado).startsWith('pbkdf2$')) return false;
  const partes = String(guardado).split('$');
  if (partes.length !== 4) return false;
  const iteracoes = parseInt(partes[1], 10);
  if (!iteracoes || iteracoes < 1) return false;
  try {
    const salt = deB64(partes[2]);
    const esperado = deB64(partes[3]);
    const chave = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(String(password)),
      'PBKDF2',
      false,
      ['deriveBits']
    );
    const bits = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt, iterations: iteracoes, hash: 'SHA-256' },
      chave,
      256
    );
    const obtido = new Uint8Array(bits);
    if (obtido.length !== esperado.length) return false;
    let diff = 0;
    for (let i = 0; i < obtido.length; i++) diff |= obtido[i] ^ esperado[i];
    return diff === 0;
  } catch (e) {
    return false;
  }
}

// A password guardada na base de dados (hash) tem prioridade.
// Enquanto nao houver hash, usa-se a password inicial (secret ESTATISTICAS_PASSWORD).
export async function verificarAcesso(env, blog, password) {
  if (!password) return false;
  if (env && env.DB) {
    try {
      const linha = await env.DB.prepare('SELECT hash FROM acessos WHERE blog = ?').bind(blog).first();
      if (linha && linha.hash) return await verificarPassword(password, linha.hash);
    } catch (e) {}
  }
  const esperada = (env && env.ESTATISTICAS_PASSWORD) || '';
  if (!esperada) return false;
  return iguais(password, esperada);
}

export async function existeAcesso(env, blog) {
  if (env && env.DB) {
    try {
      const linha = await env.DB.prepare('SELECT hash FROM acessos WHERE blog = ?').bind(blog).first();
      if (linha && linha.hash) return true;
    } catch (e) {}
  }
  return !!(env && env.ESTATISTICAS_PASSWORD);
}
