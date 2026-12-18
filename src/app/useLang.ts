import { useLocation } from 'react-router';
import { langFromPath, stripLang } from '../i18n/locale';

export function useLang() {
  return langFromPath(useLocation().pathname);
}

/** The current path without its language prefix. */
export function useNeutralPath() {
  return stripLang(useLocation().pathname);
}
