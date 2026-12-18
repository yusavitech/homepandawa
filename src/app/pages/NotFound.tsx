import { Link } from '../components/LocalLink';
import { useTranslation } from 'react-i18next';
import { SplitTitle } from '../components/catalogue';

export function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-cream pt-[120px] pb-24">
      <div className="text-center px-6">
        <h1 className="text-[40px] md:text-[56px] leading-[1.05] text-espresso">
          <SplitTitle text={t('notFound.title')} />
        </h1>
        <span className="gold-rule mx-auto mt-6 mb-8" aria-hidden="true" />
        <p className="text-muted mb-10">{t('notFound.desc')}</p>
        <Link to="/" className="btn">
          {t('notFound.button')}
        </Link>
      </div>
    </div>
  );
}
