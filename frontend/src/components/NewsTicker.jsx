import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { dateText, label, plainText, useMarketData } from '../utils/marketNewsData';
import './NewsTicker.css';

function useLatest(category, lang) {
  const result = useMarketData({ type: 'list', category, page: '1', size: '1' }, lang);
  return { ...result, category, item: result.data?.items?.[0] };
}

export default function NewsTicker() {
  const { t, i18n } = useTranslation();
  const ar = i18n.language.startsWith('ar');
  const lang = ar ? 'ar' : 'en';
  // Reuses the same category requests/cache as the home news cards.
  const metals = useLatest('metals', lang);
  const oil = useLatest('oil', lang);
  const forex = useLatest('forex', lang);
  const crypto = useLatest('crypto', lang);
  const stocks = useLatest('stocks', lang);
  const sources = [metals, oil, forex, crypto, stocks];
  const news = sources.filter(s => s.item?.title);
  const pending = sources.some(s => s.loading);
  return (
    <section className="latest-ticker" aria-label={t('ticker.latestNews')}>
      <Link className="latest-ticker-label" to="/news">
        <span className="tradxa-news-label-text">{t('ticker.latestNews')}</span>
      </Link>
      <div className="latest-ticker-window">
        {news.length ? (
          <div className="latest-ticker-track" dir="ltr">
            {[...news, ...news].map((s, index) => (
              <Link to={`/news?category=${s.category}`} className="latest-ticker-item" key={`${s.category}-${index}`} tabIndex={index >= news.length ? -1 : 0} aria-hidden={index >= news.length ? true : undefined}>
                <span className="latest-ticker-category" dir="auto">{label(s.category, ar)}</span>
                <span className="latest-ticker-title" dir="auto" lang={s.data?.contentLanguage || 'ar'}>{plainText(s.item.title)}</span>
                {s.item.publishedAt && <time className="ticker-source-note" dateTime={s.item.publishedAt}>{dateText(s.item.publishedAt, ar)}</time>}
                {!ar && s.data?.contentLanguage !== 'en' && <span className="ticker-source-note">Original Arabic</span>}
                {s.data?.stale || s.error ? <span className="ticker-source-note">{ar ? 'خبر محفوظ' : 'Cached story'}</span> : null}
              </Link>
            ))}
          </div>
        ) : (
          <div className="ticker-empty" role="status">
            {pending ? (ar ? 'جاري تحميل الأخبار…' : 'Loading news…') : (ar ? 'الأخبار غير متاحة حالياً' : 'News is temporarily unavailable')}
          </div>
        )}
      </div>
    </section>
  );
}
