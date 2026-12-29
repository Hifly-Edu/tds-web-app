// Cổng đăng nhập của app. File này tự chạy một mình, không cần cài thêm gì.
// Chưa đăng nhập thì chỉ xem được trang đăng nhập và logo. Mật khẩu lấy từ biến APP_PASSWORD trên Vercel.
export const config = { runtime: 'nodejs' };

const DAYS = 7;
const OPEN = ['/login', '/login.html', '/logo.png'];
const enc = new TextEncoder();
const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers } });
const pass = () => new Response(null, { headers: { 'x-middleware-next': '1' } });

async function sign(text, secret) {
  const key = await globalThis.crypto.subtle.importKey('raw', enc.encode('tds:' + secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await globalThis.crypto.subtle.sign('HMAC', key, enc.encode(text));
  return Array.from(new Uint8Array(sig), b => b.toString(16).padStart(2, '0')).join('');
}

function same(a, b) {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

async function loggedIn(request, secret) {
  if (!secret) return false;
  const m = (request.headers.get('cookie') || '').match(/(?:^|;\s*)tds_session=(\d+)\.([0-9a-f]{64})(?:;|$)/);
  return Boolean(m) && Number(m[1]) > Date.now() && same(m[2], await sign(m[1], secret));
}

async function login(request, secret) {
  const cookie = (value, age) => ({ 'set-cookie': `tds_session=${value}; Path=/; Max-Age=${age}; HttpOnly; Secure; SameSite=Lax` });
  if (request.method === 'DELETE') return json({ ok: true }, 200, cookie('', 0));
  if (request.method !== 'POST') return json({ code: 'method' }, 405);
  if (!secret) return json({ code: 'no_password' }, 503);
  let password = '';
  try { password = String(JSON.parse(await request.text()).password || ''); } catch (e) { /* để trống */ }
  if (!same(password, secret)) {
    await new Promise(r => setTimeout(r, 1000)); // làm chậm việc dò mật khẩu
    return json({ code: 'wrong' }, 401);
  }
  const exp = String(Date.now() + DAYS * 864e5);
  return json({ ok: true }, 200, cookie(`${exp}.${await sign(exp, secret)}`, DAYS * 86400));
}

export default async function middleware(request) {
  try {
    const secret = process.env.APP_PASSWORD || '';
    const path = new URL(request.url, 'https://app.local').pathname;
    if (path === '/api/login') return await login(request, secret);
    if (OPEN.includes(path) || (await loggedIn(request, secret))) return pass();
    if (path.startsWith('/api/')) return json({ code: 'login' }, 401);
    return new Response(null, { status: 302, headers: { location: '/login.html', 'cache-control': 'no-store' } });
  } catch (e) {
    console.error('middleware', e);
    return new Response('App dang gap loi dang nhap. Xem Logs tren Vercel.', { status: 500 }); // có lỗi thì khoá, không mở
  }
}
