import { Link as RouterLink, type LinkProps } from 'react-router';
import { useLang } from '../useLang';
import { localizePath } from '../../i18n/locale';

/** A router link whose `to` is a language-neutral path, sent to the current language's URL. */
export function Link({ to, ...props }: Omit<LinkProps, 'to'> & { to: string }) {
  const lang = useLang();
  return <RouterLink to={localizePath(to, lang)} {...props} />;
}
