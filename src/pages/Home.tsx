import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, MapPin, Star } from "lucide-react";
import { copy, isLanguage, type Language } from "@/content";
import { trpc } from "@/providers/trpc";
import { Header } from "@/components/Header";
import { SmartImage } from "@/components/SmartImage";
import { Gallery } from "@/components/Gallery";
import { BookingDialog } from "@/components/BookingDialog";
import { InfoDialog } from "@/components/InfoDialog";
import "@/App.css";

const bookingUrl = "https://www.booking.com/hotel/it/casa-la-gorga.it.html";

function browserLanguage(): Language {
  const value = navigator.language.slice(0, 2).toLowerCase();
  return isLanguage(value) ? value : "en";
}

export default function Home() {
  const params = useParams();
  const navigate = useNavigate();
  const routeLanguage = isLanguage(params.lang) ? params.lang : null;
  const stored = localStorage.getItem("casa-gorga-language");
  const storedLanguage = isLanguage(stored || undefined) ? stored as Language : null;
  const language = routeLanguage || storedLanguage || browserLanguage();
  const text = copy[language];
  const [bookingOpen, setBookingOpen] = useState(false);
  const [info, setInfo] = useState<"privacy" | "terms" | null>(null);
  const [paymentFeedback, setPaymentFeedback] = useState<{ status: "success" | "cancelled"; reference: string } | null>(() => {
    const query = new URLSearchParams(window.location.search);
    const status = query.get("status");
    const reference = query.get("booking");
    return (status === "success" || status === "cancelled") && reference ? { status, reference } : null;
  });
  const detection = trpc.locale.detect.useQuery(undefined, { enabled: !routeLanguage && !storedLanguage, retry: false });
  const openBooking = () => setBookingOpen(true);

  useEffect(() => {
    if (routeLanguage) return;
    if (storedLanguage) navigate(`/${storedLanguage}`, { replace: true });
    else if (detection.data) navigate(`/${detection.data.language}`, { replace: true });
  }, [routeLanguage, storedLanguage, detection.data, navigate]);

  useEffect(() => {
    if (!paymentFeedback) return;
    const url = new URL(window.location.href);
    url.searchParams.delete("booking");
    url.searchParams.delete("status");
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  }, [paymentFeedback]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = text.seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", text.seo.description);
  }, [language, text]);

  const mapLink = useMemo(() => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Casa La Gorga, Strada Molaccione 13, Cagli")}`, []);

  const changeLanguage = (next: Language) => {
    localStorage.setItem("casa-gorga-language", next);
    navigate(`/${next}${window.location.hash}`);
  };

  return (
    <div className="site-shell">
      <Header language={language} copy={text} onLanguageChange={changeLanguage} onBook={openBooking} />
      {paymentFeedback && (
        <div className={`payment-feedback ${paymentFeedback.status}`} role="status">
          {paymentFeedback.status === "success" && <Check size={20} />}
          <p>{paymentFeedback.status === "success" ? text.booking.paymentSuccess : text.booking.paymentCancelled}<strong>Ref. {paymentFeedback.reference}</strong></p>
          <button type="button" onClick={() => setPaymentFeedback(null)} aria-label={text.booking.close}>×</button>
        </div>
      )}
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <SmartImage name="hero" alt="Casa La Gorga, casa di pietra e giardino a Cagli" eager className="hero-media" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="hero-kicker">{text.hero.kicker}</p>
            <h1 id="hero-title"><span>{text.hero.titleA}</span><em>{text.hero.titleB}</em></h1>
            <div className="hero-bottom">
              <p>{text.hero.subtitle}</p>
              <button className="button button-cream" type="button" onClick={openBooking}>{text.hero.cta}<ArrowRight size={19} /></button>
            </div>
          </div>
          <a className="hero-scroll" href="#casa"><span>{text.hero.scroll}</span><ArrowDown size={18} /></a>
        </section>

        <section id="casa" className="section intro-section">
          <div className="section-heading">
            <span className="section-label">{text.intro.label}</span>
            <h2>{text.intro.title}</h2>
          </div>
          <div className="intro-copy">
            <p className="lead">{text.intro.text}</p>
            <ul className="fact-list">{text.intro.facts.map((fact) => <li key={fact}><Check size={17} />{fact}</li>)}</ul>
          </div>
        </section>

        <section id="galleria" className="section gallery-section">
          <div className="gallery-heading">
            <span className="section-label">{text.gallery.label}</span>
            <h2>{text.gallery.title}</h2>
          </div>
          <Gallery copy={text} />
        </section>

        <section className="experience-section">
          <div className="experience-image"><SmartImage name="river" alt="Paesaggio naturale nei dintorni di Casa La Gorga" /></div>
          <div className="experience-copy">
            <span className="section-label light">{text.experience.label}</span>
            <h2>{text.experience.title}</h2>
            <p>{text.experience.text}</p>
            <ul>{text.experience.points.map((point) => <li key={point}><Check size={17} />{point}</li>)}</ul>
          </div>
        </section>

        <section id="dintorni" className="section surroundings-section">
          <div className="surroundings-intro">
            <span className="section-label">{text.surroundings.label}</span>
            <h2>{text.surroundings.title}</h2>
            <p>{text.surroundings.text}</p>
          </div>
          <div className="places-list">
            {text.surroundings.places.map((place, index) => (
              <a key={place.name} className="place-row" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + ", Marche, Italia")}`} target="_blank" rel="noreferrer">
                <span className="place-number">0{index + 1}</span>
                <div><span className="place-tag">{place.tag}</span><h3>{place.name}</h3></div>
                <p>{place.description}</p>
                <span className="place-link">{text.surroundings.maps}<ArrowUpRight size={18} /></span>
              </a>
            ))}
          </div>
        </section>

        <section id="recensioni" className="reviews-section">
          <div className="reviews-heading"><span className="section-label light">{text.reviews.label}</span><h2>{text.reviews.title}</h2></div>
          <div className="score-block"><Star size={28} fill="currentColor" /><strong>{text.reviews.score}</strong><span>{text.reviews.outOf}</span><small>{text.reviews.based}</small></div>
          <div className="review-scores">
            {[[text.reviews.wifi, "10"], [text.reviews.staff, "9,1"], [text.reviews.location, "9,0"]].map(([label, score]) => <div key={label}><span>{label}</span><strong>{score}</strong></div>)}
          </div>
          <a className="text-link light-link" href={bookingUrl} target="_blank" rel="noreferrer">{text.reviews.read}<ArrowUpRight size={18} /></a>
        </section>

        <section className="practical-section">
          <div className="practical-image"><SmartImage name="hammock" alt="Casa La Gorga, portico e amaca in giardino" /></div>
          <div className="practical-copy">
            <span className="section-label">{text.practical.label}</span>
            <h2>{text.practical.title}</h2>
            <dl>{text.practical.items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </div>
        </section>

        <section className="final-cta">
          <SmartImage name="path" alt="Il vialetto nel giardino di Casa La Gorga" />
          <div className="final-cta-shade" />
          <div><span className="section-label light">Casa La Gorga · Cagli</span><h2>{text.hero.titleA}<br /><em>{text.hero.titleB}</em></h2><button className="button button-cream" type="button" onClick={openBooking}>{text.hero.cta}<ArrowRight size={19} /></button></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main"><a className="footer-brand" href={`/${language}`}>Casa<br />La Gorga</a><p>{text.footer.tagline}</p><a className="footer-address" href={mapLink} target="_blank" rel="noreferrer"><MapPin size={18} />{text.footer.address}</a></div>
        <div className="footer-links"><div><strong>{text.footer.explore}</strong><a href="#casa">{text.nav.house}</a><a href="#galleria">{text.nav.gallery}</a><a href="#dintorni">{text.nav.surroundings}</a><button type="button" onClick={openBooking}>{text.nav.book}</button></div><div><strong>{text.footer.legal}</strong><button type="button" onClick={() => setInfo("privacy")}>{text.footer.privacy}</button><button type="button" onClick={() => setInfo("terms")}>{text.footer.terms}</button><a href={bookingUrl} target="_blank" rel="noreferrer">{text.footer.booking}</a></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Casa La Gorga</span><span>{text.footer.license}</span><span>{text.footer.cin}</span></div>
      </footer>

      <button className="fixed-book" type="button" onClick={openBooking}><span>{text.nav.book}</span><ArrowUpRight size={20} /></button>
      <button className="mobile-book" type="button" onClick={openBooking}>{text.hero.cta}<ArrowRight size={18} /></button>
      <BookingDialog open={bookingOpen} onOpenChange={setBookingOpen} copy={text} language={language} />
      <InfoDialog kind={info} onClose={() => setInfo(null)} copy={text} language={language} />
    </div>
  );
}
