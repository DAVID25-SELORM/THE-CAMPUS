// the-campus.vercel.app is another organisation's site. Never send auth links there,
// even if an old environment variable still names it.
const FOREIGN_URL = /^https?:\/\/the-campus\.vercel\.app\/?$/i;

export function getPublicAppUrl() {
  const configured = import.meta.env?.VITE_PUBLIC_APP_URL || import.meta.env?.VITE_APP_URL || "";
  const url = configured && !FOREIGN_URL.test(configured) ? configured : window.location.origin;
  return url.replace(/\/+$/, "");
}

export function getAuthRedirectUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${getPublicAppUrl()}${normalizedPath}`;
}
