import { SplitTitle } from '../components/catalogue';
import { useTranslation } from 'react-i18next';

export function Privacy() {
  const { t } = useTranslation();
  const title = t('privacy.title');

  return (
    <article className="mx-auto max-w-3xl px-6 py-20 text-espresso">
      <h1 className="text-[40px] md:text-[56px] leading-[1.05]"><SplitTitle text={title} /></h1>
      <span className="gold-rule mt-6 mb-10" aria-hidden="true" />
      {['messages', 'browser', 'services', 'contact'].map(key => (
        <section key={key} className="mt-9">
          <h2 className="text-[24px] mb-3"><SplitTitle text={t(`privacy.${key}.title`)} /></h2>
          <span className="gold-rule mb-5" aria-hidden="true" />
          <p>{t(`privacy.${key}.text`)}</p>
        </section>
      ))}
      <a className="underline underline-offset-4 break-all" href="mailto:Yusavitocompanies@gmail.com">
        Yusavitocompanies@gmail.com
      </a>
    </article>
  );
}
