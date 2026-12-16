import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { languages, type Copy, type Language } from "@/content";

type HeaderProps = {
  language: Language;
  copy: Copy;
  onLanguageChange: (language: Language) => void;
  onBook: () => void;
};

export function Header({ language, copy: text, onLanguageChange, onBook }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return () => { document.body.style.overflow = ""; };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const links = [
    ["casa", text.nav.house],
    ["galleria", text.nav.gallery],
    ["dintorni", text.nav.surroundings],
    ["recensioni", text.nav.reviews],
  ];

  return (
    <>
      <header className="site-header">
        <a className="brand" href={`/${language}`} aria-label="Casa La Gorga">
          <span>Casa</span><span>La Gorga</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <label className="language-control">
            <span className="sr-only">Language</span>
            <select value={language} onChange={(event) => onLanguageChange(event.target.value as Language)}>
              {languages.map((item) => <option key={item.code} value={item.code}>{item.short}</option>)}
            </select>
          </label>
          <button className="header-book" type="button" onClick={onBook}>{text.nav.book}</button>
          <button className="menu-button" type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen}>
            <Menu size={25} />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu-top">
          <span className="brand"><span>Casa</span><span>La Gorga</span></span>
          <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu" tabIndex={menuOpen ? 0 : -1}><X size={30} /></button>
        </div>
        <nav aria-label="Mobile navigation">
          {links.map(([id, label], index) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
              <span>0{index + 1}</span>{label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-bottom">
          <div className="mobile-languages">
            {languages.map((item) => (
              <button key={item.code} type="button" className={item.code === language ? "active" : ""} tabIndex={menuOpen ? 0 : -1}
                onClick={() => { onLanguageChange(item.code); setMenuOpen(false); }}>{item.short}</button>
            ))}
          </div>
          <button type="button" className="button button-cream" onClick={() => { setMenuOpen(false); onBook(); }} tabIndex={menuOpen ? 0 : -1}>{text.hero.cta}</button>
        </div>
      </div>
    </>
  );
}
