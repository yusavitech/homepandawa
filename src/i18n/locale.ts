export type Lang = 'en' | 'id';

export const LANGS: Lang[] = ['en', 'id'];
export const SITE_URL = 'https://homepandawa.com';
export const LANG_COOKIE = 'lang';

/** English lives at the root (x-default); Indonesian under /id. */
export function langFromPath(pathname: string): Lang {
  return pathname === '/id' || pathname.startsWith('/id/') ? 'id' : 'en';
}

/** The path without its language prefix, always starting with "/". */
export function stripLang(pathname: string): string {
  if (langFromPath(pathname) === 'en') return pathname || '/';
  return pathname.slice(3) || '/';
}

/** Turns a language-neutral path such as "/products?category=chair" into the URL for `lang`. */
export function localizePath(path: string, lang: Lang): string {
  if (lang === 'en') return path;
  return path === '/' ? '/id' : path.startsWith('/?') ? '/id' + path.slice(1) : '/id' + path;
}

export function absoluteUrl(path: string): string {
  return SITE_URL + (path === '/' ? '/' : path);
}

export function rememberLang(lang: Lang) {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

export function rememberedLang(): Lang | undefined {
  const match = document.cookie.match(/(?:^|; )lang=(en|id)(?:;|$)/);
  return match?.[1] as Lang | undefined;
}
