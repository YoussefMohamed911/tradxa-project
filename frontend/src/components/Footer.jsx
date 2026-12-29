import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import logoDark from "../assets/tradxa-logo-dark.png";

import "./Footer.css";

const socials = [
  {
    name: "Facebook",
    icon: "facebook",
    url: "https://www.facebook.com/share/1H9zD2c8Nz/",
  },
  {
    name: "TikTok",
    icon: "tiktok",
    url: "https://www.tiktok.com/@tradxafx",
  },
  {
    name: "YouTube",
    icon: "youtube",
    url: "https://www.youtube.com/@tradxafx",
  },
  {
    name: "Instagram",
    icon: "instagram",
    url: "https://www.instagram.com/tradxa.fx/",
  },
  {
    name: "Threads",
    icon: "threads",
    url: "https://www.threads.com/@tradxa.fx",
  },
  {
    name: "X",
    icon: "x",
    url: "https://x.com/tradxafx",
  },
  {
    name: "Telegram",
    icon: "telegram",
    url: "https://t.me/TradxaiFx",
  },
];

const pages = [
  { to: "/", en: "Home", ar: "الرئيسية" },
  { to: "/news", en: "News", ar: "الأخبار" },
  {
    to: "/calendar",
    en: "Economic Calendar",
    ar: "التقويم الاقتصادي",
  },
  {
    to: "/markets",
    en: "FX Companies",
    ar: "شركات الفوركس",
  },
  { to: "/books", en: "Education", ar: "التعليم" },
  { to: "/signals", en: "Signals", ar: "الإشارات" },
];

const disclosures = [
  {
    enTitle: "Information and education",
    arTitle: "المعلومات والتوعية",
    en: "Tradxa provides financial news, market data, economic calendars, analysis and trading signals for general information and education. This content is not personalised investment advice, an offer to buy or sell financial instruments, or a guarantee of any trading outcome.",
    ar: "تقدّم Tradxa الأخبار المالية وبيانات الأسواق والتقويم الاقتصادي والتحليلات وإشارات التداول للمعلومات العامة والتوعية. ولا يُعد المحتوى نصيحة استثمارية مخصّصة، أو عرضًا لشراء أو بيع أدوات مالية، أو ضمانًا لأي نتيجة تداول.",
  },
  {
    enTitle: "Trading risks",
    arTitle: "مخاطر التداول",
    en: "Trading financial instruments and cryptocurrencies, particularly with leverage or margin, may result in the loss of some or all of your invested capital. Consider your circumstances, experience, objectives and trading costs. Never trade with money you cannot afford to lose. Seek independent professional advice where appropriate.",
    ar: "قد يؤدي تداول الأدوات المالية والعملات الرقمية، خصوصًا باستخدام الرافعة المالية أو الهامش، إلى خسارة جزء من رأس المال المستثمر أو كله. راعِ ظروفك المالية وخبرتك وأهدافك وتكاليف التداول. لا تتداول بأموال لا يمكنك تحمّل خسارتها، واستعن بمستشار مستقل ومؤهّل عند الحاجة.",
  },
  {
    enTitle: "Data and availability",
    arTitle: "البيانات وتوافر الخدمة",
    en: "Third-party information may be delayed, incomplete, interrupted or inaccurate. Prices and signal levels are indicative and may differ from your broker’s prices. Verify relevant information independently before making a trading decision.",
    ar: "قد تتأخر بيانات الجهات الخارجية أو تنقطع أو تكون ناقصة أو غير دقيقة. الأسعار ومستويات الإشارات استرشادية وقد تختلف عن أسعار وسيطك. تحقّق من المعلومات بصورة مستقلة قبل اتخاذ أي قرار تداول.",
  },
  {
    enTitle: "Performance and results",
    arTitle: "الأداء والنتائج",
    en: "Past performance does not predict future results. Displayed signal results are not verified returns achieved by Tradxa or its users. Hypothetical, simulated or source-reported results may not reflect actual execution, spreads, commissions, slippage, liquidity or other trading conditions. Actual outcomes may differ materially.",
    ar: "الأداء السابق لا يتنبأ بالنتائج المستقبلية. نتائج الإشارات المعروضة ليست عوائد تم التحقق من تحقيق Tradxa أو مستخدميها لها. وقد لا تعكس النتائج الافتراضية أو المحاكاة أو المنقولة عن مصادر خارجية التنفيذ الفعلي وفروق الأسعار والعمولات والانزلاق السعري والسيولة وغيرها من ظروف التداول. وقد تختلف النتائج الفعلية بصورة جوهرية.",
  },
  {
    enTitle: "Responsibility",
    arTitle: "المسؤولية",
    en: "You remain responsible for your trading decisions. To the extent permitted by applicable law, Tradxa does not accept liability for losses arising from reliance on its content, data errors or service interruptions. Nothing here excludes or limits liability that cannot lawfully be excluded or limited.",
    ar: "تظل مسؤولًا عن قرارات التداول الخاصة بك. وفي الحدود التي يسمح بها القانون، لا تتحمّل Tradxa المسؤولية عن الخسائر الناشئة عن الاعتماد على المحتوى أو أخطاء البيانات أو انقطاع الخدمة. ولا يستبعد هذا النص أو يحدّ من أي مسؤولية لا يجوز قانونًا استبعادها أو تقييدها.",
  },
  {
    enTitle: "Content rights",
    arTitle: "حقوق المحتوى",
    en: "Original Tradxa content and branding belong to their respective rights holders. Third-party content and data remain subject to their owners’ rights and applicable licence terms. Availability on this website does not grant permission to reproduce or redistribute such material.",
    ar: "تعود حقوق المحتوى الأصلي والعلامات التجارية إلى أصحابها. وتظل بيانات ومحتويات الجهات الخارجية خاضعة لحقوق أصحابها وشروط الترخيص المعمول بها. وإتاحتها على الموقع لا تمنح إذنًا بإعادة نشرها أو توزيعها.",
  },
];

function SocialIcon({ type }) {
  return (
    <svg
      className="txf-social-icon"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {type === "facebook" && (
        <path
          fill="currentColor"
          d="M14 22v-9h3l.5-4H14V6.5c0-1.2.4-2 2-2h1.7V1.1C17.4 1 16.4 1 15.1 1 12.4 1 10.5 2.7 10.5 5.8V9H7.4v4h3.1v9H14Z"
        />
      )}

      {type === "tiktok" && (
        <path
          fill="currentColor"
          d="M16.6 1H13v14.4a3.1 3.1 0 1 1-2.7-3.1V8.7a6.7 6.7 0 1 0 6.3 6.7V8a9 9 0 0 0 5.3 1.7V6.1A5.4 5.4 0 0 1 16.6 1Z"
        />
      )}

      {type === "youtube" && (
        <>
          <rect
            x="1"
            y="4"
            width="22"
            height="16"
            rx="5"
            fill="currentColor"
          />
          <path
            d="m10 8 6 4-6 4Z"
            fill="var(--surface-1, #0d1b2a)"
          />
        </>
      )}

      {type === "instagram" && (
        <g stroke="currentColor" strokeWidth="1.8">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
          />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="17.5"
            cy="6.5"
            r="1"
            fill="currentColor"
            stroke="none"
          />
        </g>
      )}

      {type === "threads" && (
        <path
          d="M20.1 7.4C19 3.8 16.3 2 12.3 2 6.7 2 3.5 5.6 3.5 12s3.2 10 8.8 10c5.1 0 8.2-2.7 8.2-6.7 0-3.4-2.8-5.6-6.8-5.6-3.3 0-5.4 1.5-5.4 3.9 0 2 1.5 3.3 3.6 3.3 3.1 0 4.8-2.1 4.8-6.1 0-3.3-1.6-5.1-4.5-5.1-1.8 0-3.2.7-4.1 2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {type === "x" && (
        <path
          fill="currentColor"
          d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-5-7.6L5.3 22H2.1l8.3-9.5L.8 2h6.5l4.6 7L18.9 2Zm-1.1 18h1.8L6.3 3.9H4.4L17.8 20Z"
        />
      )}

      {type === "telegram" && (
        <path
          fill="currentColor"
          d="M21.4 3.5 18.2 20c-.2 1.1-.9 1.4-1.8.9l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.3L5.8 13.7l-4.8-1.5c-1-.3-1-1 .2-1.5L20 3.4c.9-.3 1.6.2 1.4 1.1Z"
        />
      )}
    </svg>
  );
}

function Footer() {
  const { i18n } = useTranslation();

  const ar = (
    i18n.resolvedLanguage ||
    i18n.language ||
    "en"
  ).startsWith("ar");

  const label = (en, arabic) => (ar ? arabic : en);

  return (
    <footer
      className="txf"
      dir={ar ? "rtl" : "ltr"}
      lang={ar ? "ar" : "en"}
    >
      <div className="txf-wrap">
        <div className="txf-top">
          <div className="txf-brand">
            <Link
              to="/"
              className="txf-logo-link"
              aria-label="Tradxa"
            >
              <img
                className="txf-logo"
                src={logoDark}
                alt="Tradxa"
                width="190"
                height="60"
                loading="lazy"
              />
            </Link>

            <p className="txf-tagline">
              {label(
                "A clearer view of the markets.",
                "رؤية أوضح للأسواق."
              )}
            </p>

            <p className="txf-description">
              {label(
                "Market news, insights and education. All in one place.",
                "أخبار الأسواق والتحليلات والتعليم، في مكان واحد."
              )}
            </p>
          </div>

          <nav
            className="txf-navigation"
            aria-label={label(
              "Explore Tradxa",
              "تصفّح Tradxa"
            )}
          >
            <h2>{label("Explore", "تصفّح الموقع")}</h2>

            <div className="txf-page-links">
              {pages.map((page) => (
                <Link key={page.to} to={page.to}>
                  {ar ? page.ar : page.en}
                </Link>
              ))}
            </div>
          </nav>

          <div className="txf-contact">
            <h2>{label("Stay connected", "تواصل معنا")}</h2>

            <div className="txf-socials">
              {socials.map((social) => (
                <a
                  key={social.icon}
                  className={`txf-social txf-social-${social.icon}`}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} — ${label(
                    "opens in a new tab",
                    "يفتح في تبويب جديد"
                  )}`}
                >
                  <span className="txf-social-symbol">
                    <SocialIcon type={social.icon} />
                  </span>

                  <span dir="ltr">{social.name}</span>

                  <span
                    className="txf-arrow"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <section
          className="txf-risk"
          aria-labelledby="txf-risk-heading"
        >
          <h2 id="txf-risk-heading">
            {label(
              "Risk Disclosure",
              "الإفصاح عن المخاطر"
            )}
          </h2>

          <p>
            {label(
              "Trading involves substantial risk and may result in the loss of some or all of your invested capital. Tradxa content is for information and education, not personalised investment advice. Data may be delayed or inaccurate. Past performance does not predict future results.",
              "ينطوي التداول على مخاطر كبيرة، وقد يؤدي إلى خسارة جزء من رأس المال المستثمر أو كله. محتوى Tradxa للمعلومات والتوعية، وليس نصيحة استثمارية مخصّصة. قد تتأخر البيانات أو تكون غير دقيقة، والأداء السابق لا يتنبأ بالنتائج المستقبلية."
            )}
          </p>

          <details className="txf-details">
            <summary>
              {label(
                "Read full disclosure",
                "قراءة الإفصاح الكامل"
              )}
            </summary>

            <div className="txf-disclosure-grid">
              {disclosures.map((item) => (
                <section key={item.enTitle}>
                  <h3>
                    {ar ? item.arTitle : item.enTitle}
                  </h3>

                  <p>{ar ? item.ar : item.en}</p>
                </section>
              ))}
            </div>
          </details>
        </section>

        <div className="txf-bottom">
          <span>
            © {new Date().getFullYear()} Tradxa.{" "}
            {label(
              "All rights reserved.",
              "جميع الحقوق محفوظة."
            )}
          </span>

          <span>
            {label(
              "Knowledge before decisions.",
              "المعرفة قبل القرار."
            )}
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;