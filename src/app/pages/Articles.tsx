import { useTranslation } from 'react-i18next';
import { Link } from '../components/LocalLink';
import { Photo } from '../components/WorkshopPhoto';
import { SplitTitle } from '../components/catalogue';
import { sortedArticles } from '../data/articles';
import { useLang } from '../useLang';

export const formatDate = (iso: string, lang: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });

export function Articles() {
  const lang = useLang();
  const { t } = useTranslation();
  const articles = sortedArticles();

  return (
    <div className="bg-cream">
      <header className="frame-inset bg-forest text-cream">
        <Photo name="oldwood-pile" sizes="100vw" eager />
        <div className="absolute inset-0 overlay-forest" />
        <div className="relative max-w-3xl mx-auto px-10 pt-14 pb-12 md:pt-20 md:pb-16 text-center">
          <h1 className="text-[40px] md:text-[56px] leading-[1.05]">
            <SplitTitle text={t('articles.title')} />
          </h1>
          <span className="gold-rule mx-auto my-6" aria-hidden="true" />
          <p className="text-cream/90">{t('articles.desc')}</p>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-section-gap-mobile md:py-section-gap-desktop">
        <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {articles.map(article => {
            const copy = article.copy[lang];
            return (
              <li key={article.slug}>
                <Link to={`/articles/${article.slug}`} className="group block h-full">
                  <article className="h-full flex flex-col">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] mb-5">
                      <Photo name={article.photo} sizes="(min-width: 1280px) 390px, (min-width: 1024px) calc(33vw - 40px), (min-width: 768px) calc(50vw - 44px), calc(100vw - 48px)" />
                    </div>
                    <p className="eyebrow !text-[11px] mb-2">
                      <time dateTime={article.published}>{formatDate(article.published, lang)}</time>
                      {' · '}{t('articles.minutes', { count: article.readMinutes })}
                    </p>
                    <h2 className="text-[22px] leading-[1.25] font-semibold mb-3 group-hover:underline underline-offset-4 decoration-camel">{copy.title}</h2>
                    <p className="text-muted flex-grow">{copy.description}</p>
                    <span className="mt-4 eyebrow">{t('articles.read')} →</span>
                  </article>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
