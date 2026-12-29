// Chạy trước mọi trang: chưa đăng nhập thì không xem được bất kỳ file nào, kể cả ảnh và file mẫu.
import { next } from '@vercel/functions';
import { isLoggedIn } from './lib/auth.js';

export const config = { runtime: 'nodejs' };

const OPEN = new Set(['/login', '/login.html', '/api/login', '/logo.png']);

export default async function middleware(request) {
  const { pathname } = new URL(request.url);
  if (OPEN.has(pathname) || (await isLoggedIn(request))) return next();
  if (pathname.startsWith('/api/')) return Response.json({ code: 'login' }, { status: 401 });
  return new Response(null, { status: 302, headers: { Location: '/login.html', 'Cache-Control': 'no-store' } });
}
