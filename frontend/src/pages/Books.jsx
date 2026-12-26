import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./Books.css";

const books = [
  {
    id: "forex",
    title: ["Learn Forex", "تعلّم الفوركس"],
    badge: ["BEGINNER GUIDE", "دليل المبتدئين"],
    subtitle: ["From understanding the market to placing your first demo trade.", "من فهم السوق إلى تنفيذ أول صفقة تجريبية."],
    description: ["Understand currency pairs, charts, leverage and risk management. Practise with worked examples, a four-week training plan and a trading journal.", "افهم أزواج العملات والرسوم البيانية والرافعة المالية وإدارة المخاطر. تدرّب بالأمثلة الحسابية وخطة تدريب لأربعة أسابيع وسجل للتداول."],
    level: ["Beginner", "مبتدئ"],
    pages: 36,
    files: { ar: "/books/forex-guide.pdf", en: "/books/forex-guide-en.pdf" },
    covers: { ar: "/books/tradxa-forex-ar-cover.jpg", en: "/books/tradxa-forex-en-cover.jpg" },
  },
  {
    id: "risk-management",
    title: ["Risk Management", "إدارة المخاطر"],
    badge: ["RISK MANAGEMENT", "إدارة المخاطر"],
    subtitle: ["A practical guide to position sizing and trade exits.", "دليل عملي لحساب حجم الصفقة وإدارة الخسارة."],
    description: ["Learn how risk budgets, stop distances, position sizes, trading costs and slippage affect potential losses. Includes worked examples and a trade journal.", "تعرّف على ميزانية المخاطرة ومسافة وقف الخسارة وحجم الصفقة والتكاليف والانزلاق السعري، مع أمثلة حسابية وسجل للصفقات."],
    level: ["Practical guide", "دليل عملي"],
    pages: 15,
    files: { ar: "/books/risk-management-ar.pdf", en: "/books/risk-management-en.pdf" },
    covers: { ar: "/books/tradxa-risk-ar-cover.jpg", en: "/books/tradxa-risk-en-cover.jpg" },
  },
  {
    id: "fundamental-analysis",
    title: ["Fundamental Analysis", "التحليل الأساسي"],
    badge: ["FUNDAMENTAL ANALYSIS", "التحليل الأساسي"],
    subtitle: ["A practical guide to financial news and economic indicators.", "دليل عملي لفهم الأخبار والمؤشرات الاقتصادية."],
    description: ["Understand financial news, unemployment, inflation, GDP, CPI, crude oil inventories and natural gas storage. Includes hypothetical examples, a news analysis worksheet and MQL5 references.", "افهم الأخبار المالية والبطالة والتضخم والناتج المحلي الإجمالي ومؤشر أسعار المستهلكين ومخزون النفط والغاز الطبيعي، مع أمثلة افتراضية ونموذج تحليل ومراجع MQL5."],
    level: ["Practical guide", "دليل عملي"],
    pages: 15,
    files: { ar: "/books/fundamental-analysis-ar.pdf", en: "/books/fundamental-analysis-en.pdf" },
    covers: { ar: "/books/tradxa-fundamental-cover-ar.jpg", en: "/books/tradxa-fundamental-cover-en.jpg" },
  },
];

function BookCard({ book, isArabic }) {
  const [selected, setSelected] = useState(null);
  const language = selected || (isArabic ? "ar" : "en");
  const label = (en, ar) => isArabic ? ar : en;
  const text = (pair) => pair[isArabic ? 1 : 0];
  const edition = language === "ar" ? "العربية" : "English";
  return (
    <article className="featured-book" id={book.id}>
      <div className="book-cover-wrap">
        <img src={book.covers[language]} alt={book.title[language === "ar" ? 1 : 0]} lang={language} className="book-cover" loading="lazy" width="595" height="842" />
      </div>
      <div className="book-info">
        <span className="book-label">{text(book.badge)}</span>
        <h2>{text(book.title)}</h2>
        <h3>{text(book.subtitle)}</h3>
        <p>{text(book.description)}</p>
        <div className="book-meta">
          <span>{book.pages} {label("Pages", "صفحة")}</span>
          <span>{text(book.level)}</span>
          <span>{edition}</span><span>PDF</span>
        </div>
        <fieldset className="book-language-picker">
          <legend>{label("Choose book language", "اختر لغة الكتاب")}</legend>
          <div className="book-language-options">
            <button type="button" lang="ar" aria-pressed={language === "ar"} onClick={() => setSelected("ar")}>العربية</button>
            <button type="button" lang="en" aria-pressed={language === "en"} onClick={() => setSelected("en")}>English</button>
          </div>
        </fieldset>
        <div className="book-actions">
          <a href={book.files[language]} target="_blank" rel="noopener noreferrer" className="book-btn primary">{label("Read Book", "قراءة الكتاب")} · {edition}</a>
          <a href={book.files[language]} download={`TRADXA-${book.id}-${language.toUpperCase()}.pdf`} className="book-btn secondary">{label("Download PDF", "تحميل PDF")}</a>
        </div>
      </div>
    </article>
  );
}

export default function Books() {
  const { i18n } = useTranslation();
  const isArabic = (i18n.resolvedLanguage || i18n.language || "en").startsWith("ar");
  const label = (en, ar) => isArabic ? ar : en;
  return (
    <main className="books-page" dir={isArabic ? "rtl" : "ltr"}>
      <section className="books-hero"><div className="container">
        <span className="books-eyebrow">{label("TRADXA EDUCATION", "تعليم TRADXA")}</span>
        <h1>{label("Education", "التعليم")}</h1>
        <p>{label("Learn trading through practical books and structured educational resources.", "تعلّم التداول من خلال الكتب العملية والموارد التعليمية المنظمة.")}</p>
      </div></section>
      <section className="books-content"><div className="container">
        <div className="education-section-head">
          <div><span className="books-eyebrow">{label("TRADING BOOKS", "كتب التداول")}</span><h2>{label("Start Learning", "ابدأ التعلّم")}</h2></div>
          <span className="education-count">{label("3 books · Arabic & English", "٣ كتب · بالعربية والإنجليزية")}</span>
        </div>
        <div className="books-library">{books.map(book => <BookCard key={`${book.id}-${isArabic}`} book={book} isArabic={isArabic} />)}</div>
        <p className="books-disclaimer">{label("Educational content only. Examples are hypothetical and are not trading recommendations or guarantees of future results.", "محتوى تعليمي فقط. الأمثلة افتراضية وليست توصيات تداول أو ضمانًا لنتائج مستقبلية.")}</p>
      </div></section>
    </main>
  );
}
