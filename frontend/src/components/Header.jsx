import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

import logoDark from "../assets/tradxa-logo-dark.png";
import logoLight from "../assets/tradxa-logo-light.png";

import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";
import InstallAppButton from "./InstallAppButton";

import { useTheme } from "../context/ThemeContext";
import { supabase } from "../Lib/supabase";

import "./Header.css";

function Header() {
  const { t, i18n } = useTranslation();
  const ar = i18n.language?.startsWith("ar");
  const { theme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => { setMenuOpen(false); }, [location.pathname, location.search]);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);

  const [user, setUser] = useState(null);

  const logo = theme === "dark" ? logoDark : logoLight;

  const navClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user || null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    navigate("/");
  };

  const userName = user?.user_metadata?.full_name || user?.email?.split("@")[0];

  return (
    <header className={`header${menuOpen ? " menu-open" : ""}`}>
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <img
            src={logo}
            alt="Tradxa - Trade Expert AI"
            className="brand-logo"
          />
        </Link>

        <nav className="nav" id="tradxa-navigation" aria-label={ar ? "التنقل الرئيسي" : "Main navigation"}
          onClick={(event) => { if (event.target.closest("a")) setMenuOpen(false); }}>
  <NavLink to="/" end className={navClass}>
    {t("nav.home")}
  </NavLink>

  <NavLink to="/news" className={navClass}>
    {t("nav.news")}
  </NavLink>

  <NavLink to="/calendar" className={navClass}>
    {t("nav.calendar")}
  </NavLink>

  <NavLink to="/markets" className={navClass}>
    {t("nav.markets")}
  </NavLink>

  <NavLink to="/books" className={navClass}>
    {t("nav.books") === "Books" ? "Educations" : t("nav.books")}
  </NavLink>

  <NavLink to="/signals" className={navClass}>
    {t("nav.signals")}
  </NavLink>
</nav>

        <div className="header-actions">
          <LanguageToggle />
          <ThemeToggle />
          <button type="button" className="header-control-btn mobile-menu-toggle"
            aria-expanded={menuOpen} aria-controls="tradxa-navigation tradxa-account-actions"
            aria-label={menuOpen ? (ar ? "إغلاق القائمة" : "Close menu") : (ar ? "فتح القائمة" : "Open menu")}
            onClick={() => setMenuOpen(open => !open)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
        <div className="header-account-actions" id="tradxa-account-actions"
          onClick={(event) => { if (event.target.closest("a")) setMenuOpen(false); }}>
          <InstallAppButton />

          {!user ? (
            <>
              <Link to="/login" className="login-btn">
                {t("nav.login")}
              </Link>

              <Link to="/register" className="register-btn">
                {t("nav.register")}
              </Link>
            </>
          ) : (
            <div className="user-area">
              <Link to="/account" className="user-name">
                👤 {userName}
              </Link>

              <button
                type="button"
                className="logout-btn"
                onClick={handleLogout}
              >
                {ar ? "تسجيل الخروج" : "Logout"}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
