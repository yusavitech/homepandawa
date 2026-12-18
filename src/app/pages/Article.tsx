import { useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { Link } from '../components/LocalLink';
import { Photo } from '../components/WorkshopPhoto';
import { articleBySlug } from '../data/articles';
import { CATEGORIES } from '../data/products';
import { useLang } from '../useLang';
import { whatsappLink } from '../whatsapp';
import { formatDate } from './Articles';
import { NotFound } from './NotFound';

export function Article() {
  const lang = useLang();
  const { t } = useTranslation();
  const { slug = '' } = useParams<{ slug: string }>();
  const article = articleBySlug(slug);
  if (!article) return <NotFound />;
  const copy = article.copy[lang];
  const category = CATEGORIES.find(c => c.id === article.category);

  return (
    <article className="bg-cream">
      <header className="max-w-3xl mx-auto px-6 pt-12 md:pt-16">
        <Link to="/articles" className="inline-flex items-center gap-2 eyebrow mb-8 hover:underline underline-offset-4">
          <ArrowLeft size={14} /> {t('articles.back')}
        </Link>
        <h1 className="text-[34px] md:text-[48px] leading-[1.1] tracking-[-0.02em] text-balance">{copy.title}</h1>
        <p className="eyebrow !text-[11px] mt-5">
          Home Pandawa · <time dateTime={article.published}>{formatDate(article.published, lang)}</time>
          {article.updated && <> · {t('articles.updated')} <time dateTime={article.updated}>{formatDate(article.updated, lang)}</time></>}
          {' · '}{t('articles.minutes', { count: article.readMinutes })}
        </p>
      </header>

      <div className="max-w-5xl mx-auto px-6 mt-10">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[4px]">
          <Photo name={article.photo} eager sizes="(min-width: 1072px) 1024px, calc(100vw - 48px)" />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12 md:py-16">
        {/* Answer first: what search snippets and AI assistants quote. */}
        <section aria-label={t('articles.summary')} className="border-l-2 border-camel pl-5 mb-10">
          <p className="text-[18px] leading-[1.6]">{copy.summary}</p>
        </section>

        <section aria-labelledby="key-points" className="bg-beige/60 rounded-[4px] p-6 mb-10">
          <h2 id="key-points" className="eyebrow mb-3">{t('articles.points')}</h2>
          <ul className="list-disc pl-5 space-y-2">
            {copy.points.map(point => <li key={point}>{point}</li>)}
          </ul>
        </section>

        <div className="prose-article" dangerouslySetInnerHTML={{ __html: copy.body }} />

        {copy.faq.length > 0 && (
          <section aria-labelledby="faq" className="mt-14 border-t border-camel/50 pt-10">
            <h2 id="faq" className="text-[26px] md:text-[30px] leading-[1.2] font-semibold mb-6">{t('articles.faq')}</h2>
            <dl className="space-y-6">
              {copy.faq.map(item => (
                <div key={item.q}>
                  <dt className="font-semibold mb-1">{item.q}</dt>
                  <dd>{item.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <aside className="mt-14 bg-forest text-cream rounded-[4px] p-8 text-center">
          <p className="text-[22px] leading-[1.3] mb-6">{t('articles.cta')}</p>
          <div className="flex flex-wrap justify-center gap-4 max-sm:flex-col">
            <a {...whatsappLink(lang)} className="btn btn-light"><MessageCircle size={16} strokeWidth={1.6} />{t('home.cta.button')}</a>
            {category && (
              <Link to={`/products?category=${category.id}`} className="btn btn-outline-light">
                {t('home.collections.see', { name: t(`home.collections.items.${category.id}.name`).toLowerCase() })}
              </Link>
            )}
          </div>
        </aside>
      </div>
    </article>
  );
}
