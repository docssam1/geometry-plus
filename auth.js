// 로그인(이메일 인증번호) — 무료로 열되 사용자를 확인한다(원장 2026-12-09 「반드시 사용자 로그인 과정」「이메일 인증」).
// 인증은 Supabase Auth 이메일 인증번호(OTP)이고, 회원은 user_metadata.gp_member 로 표시해 다른 프로그램 회원과 구분해 센다.
const SB = "https://fgahqumaldheqettmvqg.supabase.co";
const ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZnYWhxdW1hbGRoZXFldHRtdnFnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE2NjAzNDcsImV4cCI6MjA5NzIzNjM0N30.iUXLFteDc_xIp_Xj506BKTxnZRYMObmTYQ2Dgh9RAqs";
const KEY = "gp.auth";
export const KAKAO = "https://open.kakao.com/me/gfield";
const call = async (path, body, token) => {
  const r = await fetch(`${SB}/auth/v1/${path}`, { method: body ? "POST" : "GET", headers: { apikey: ANON, "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(d.error_code || d.code || d.msg || "auth_failed"); e.status = r.status; throw e; }
  return d;
};
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
const write = (s) => { try { s ? localStorage.setItem(KEY, JSON.stringify(s)) : localStorage.removeItem(KEY); } catch { /* 저장이 막힌 브라우저 */ } };
const pack = (d, email) => ({ email, access: d.access_token, refresh: d.refresh_token, until: Date.now() + Math.min(Number(d.expires_in) || 3600, 3600) * 1000 - 60000 });

export const current = () => { const s = read(); return s && s.email && s.refresh ? s : null; };
export const sendCode = (email) => call("otp", { email, create_user: true });
export async function verifyCode(email, token) {
  const d = await call("verify", { email, token, type: "email" });
  const s = pack(d, email); write(s);
  // 이 프로그램의 회원 표시(용량 증빙용 — 이메일 인증을 마친 사람만 센다)
  try { const meta = (d.user && d.user.user_metadata) || {}; if (!meta.gp_member) await fetch(`${SB}/auth/v1/user`, { method: "PUT", headers: { apikey: ANON, "Content-Type": "application/json", Authorization: `Bearer ${s.access}` }, body: JSON.stringify({ data: { gp_member: true, gp_joined: new Date().toISOString() } }) }); } catch { /* 표시가 안 돼도 로그인은 된다 */ }
  return s;
}
export async function refresh() {
  const s = read(); if (!s) return null;
  if (Date.now() < s.until) return s;
  try { const d = await call("token?grant_type=refresh_token", { refresh_token: s.refresh }); const n = pack(d, s.email); write(n); return n; }
  catch (e) { if (e.status === 400 || e.status === 401 || e.status === 403) write(null); return read(); }
}
export const signOut = () => write(null);
