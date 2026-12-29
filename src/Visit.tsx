import type { CSSProperties } from 'react';
import { ArrowUp, ArrowUpRight, Heart, MapPin, MessageCircle, Navigation, ShoppingBag, Sparkles } from 'lucide-react';
import Logo from './Logo';
import { PRODUCTS, rand } from './products';
import { ADDRESS, ADDRESS_NOTE, BRAND, MAPS_URL, TAGLINE, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from './config';

const image = (id: string) => PRODUCTS.find(p => p.id === id)!.image;
const delay = (ms: number) => ({ '--d': `${ms}ms` } as CSSProperties);
const PORTFOLIO_URL = 'https://portfolio.azhyre.co.za';
const TICKER = ['Ice Pops', 'Slushies', 'Sweets Cups', 'Sweet Skewers', 'Cupcake Cups', 'Mix your own flavours'];

export function Ticker() {
  const run = TICKER.flatMap(word => [word, '✦']);
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map(copy => <span key={copy}>{run.map((word, i) => <b key={i}>{word}</b>)}</span>)}
      </div>
    </div>
  );
}

// Illustrated (not to scale) map card: streets, Mayor's Park and the shop pin opposite it.
function MapCard() {
  return (
    <svg className="map-card" viewBox="0 0 400 300" role="img" aria-label={`Map sketch: Pearl's Candy Crush Corner at ${ADDRESS}, ${ADDRESS_NOTE.toLowerCase()}`}>
      <rect width="400" height="300" rx="28" fill="#FEF4EA" />
      <g stroke="#F6D3DF" strokeWidth="22" strokeLinecap="round">
        <path d="M-10 190H410" /><path d="M120 -10V310" /><path d="M300 -10L250 310" />
      </g>
      <g stroke="#FBE5EC" strokeWidth="10" strokeLinecap="round">
        <path d="M-10 70H410" /><path d="M-10 262H410" /><path d="M40 -10V310" />
      </g>
      <path d="M-10 190H410" stroke="#fff" strokeWidth="2" strokeDasharray="10 10" />
      <rect x="140" y="88" width="132" height="82" rx="16" fill="#CDEBC8" />
      <g fill="#9ED497"><circle cx="168" cy="114" r="12" /><circle cx="196" cy="132" r="15" /><circle cx="238" cy="112" r="11" /><circle cx="248" cy="148" r="9" /></g>
      <text x="206" y="162" textAnchor="middle" fontFamily="'Barlow Semi Condensed', sans-serif" fontWeight="700" fontSize="14" fill="#3F7A3A">Mayor’s Park</text>
      <text x="24" y="182" fontFamily="'Barlow Semi Condensed', sans-serif" fontWeight="700" fontSize="13" fill="#B8577A">Mabasotho St</text>
      <g className="map-pin">
        <ellipse cx="206" cy="244" rx="16" ry="5" fill="#6D010A" opacity=".18" />
        <path d="M206 242C206 242 180 214 180 198A26 26 0 0 1 232 198C232 214 206 242 206 242Z" fill="#E50862" stroke="#fff" strokeWidth="4" />
        <circle cx="206" cy="198" r="9" fill="#fff" />
      </g>
      <g transform="translate(244 206)">
        <rect width="132" height="46" rx="14" fill="#6D010A" />
        <text x="66" y="22" textAnchor="middle" fontFamily="'Lobster', cursive" fontSize="19" fill="#fff">Pearl’s</text>
        <text x="66" y="38" textAnchor="middle" fontFamily="'Barlow Semi Condensed', sans-serif" fontWeight="700" fontSize="12" fill="#FAB4CE">122 Mabasotho St</text>
      </g>
    </svg>
  );
}

export function VisitSection() {
  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      <div className="visit-inner">
        <div className="visit-copy">
          <p className="visit-eyebrow" data-reveal><Sparkles size={18} /> Find us in Orlando West</p>
          <h2 id="visit-title" data-reveal style={delay(80)}>Come say hi</h2>
          <p className="visit-lede" data-reveal style={delay(160)}>Pop in for an ice-cold slushie, or send us your order on WhatsApp.</p>

          <ul className="visit-contacts">
            <li data-reveal style={delay(220)}>
              <span className="visit-icon"><MapPin size={24} /></span>
              <span><strong>{ADDRESS}</strong><small>{ADDRESS_NOTE}</small></span>
            </li>
            <li data-reveal style={delay(300)}>
              <span className="visit-icon visit-icon-green"><MessageCircle size={24} /></span>
              <span><strong>WhatsApp {WHATSAPP_DISPLAY}</strong><small>Orders and questions</small></span>
            </li>
          </ul>

          <div className="visit-actions" data-reveal style={delay(380)}>
            <a className="btn btn-light" href={MAPS_URL} target="_blank" rel="noopener noreferrer"><Navigation size={18} /> Get directions</a>
            <a className="btn btn-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Chat on WhatsApp</a>
          </div>

          <ol className="visit-steps" aria-label="How to order">
            <li data-reveal="pop" style={delay(450)}><b>1</b><span>Pick your treats</span></li>
            <li data-reveal="pop" style={delay(550)}><b>2</b><span>Send it on WhatsApp</span></li>
            <li data-reveal="pop" style={delay(650)}><b>3</b><span>Enjoy!</span></li>
          </ol>
        </div>

        <div className="visit-visual" data-reveal="right" style={delay(150)}>
          <img className="visit-float visit-float-slushie" src={image('slushie')} alt="" aria-hidden="true" />
          <a className="visit-map" href={MAPS_URL} target="_blank" rel="noopener noreferrer" aria-label="Open the shop location in Google Maps">
            <MapCard />
            <span className="visit-map-cta"><Navigation size={16} /> Open in Maps</span>
          </a>
          <img className="visit-float visit-float-ice" src={image('ice-pops')} alt="" aria-hidden="true" />
        </div>
      </div>
      <p className="support" data-reveal>Support Small Business <Heart className="beat" size={22} fill="currentColor" /></p>
    </section>
  );
}

// Sprinkles drifting down behind the footer (decorative).
const SPRINKLES = Array.from({ length: 16 }, (_, i) => ({
  x: (i * 61) % 100,
  colour: ['#E50862', '#FB6600', '#FAD002', '#0086F2', '#52C5FB', '#FAB4CE'][i % 6],
  rotate: (i * 47) % 180,
  duration: 11 + (i * 7) % 9,
  delay: -((i * 3.7) % 18),
}));

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="sprinkles" aria-hidden="true">
        {SPRINKLES.map((s, i) => (
          <i key={i} style={{ left: `${s.x}%`, background: s.colour, '--r': `${s.rotate}deg`, animationDuration: `${s.duration}s`, animationDelay: `${s.delay}s` } as CSSProperties} />
        ))}
      </div>

      <div className="footer-grid">
        <div className="footer-brand" data-reveal>
          <Logo className="footer-logo" />
          <p className="footer-tagline">{TAGLINE} ♡</p>
          <a className="btn btn-primary" href="#/shop"><ShoppingBag size={18} /> Shop the treats</a>
        </div>

        <nav className="footer-col footer-treats" aria-label="Treats" data-reveal style={delay(100)}>
          <h3>Treats</h3>
          <ul>
            {PRODUCTS.map((item, i) => (
              <li key={item.id} data-reveal="pop" style={delay(160 + i * 70)}>
                <a href={`#/treats/${item.id}`}><span>{item.name}</span><b>{rand(item.price)}</b></a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col footer-find" data-reveal style={delay(200)}>
          <h3>Find us</h3>
          <ul>
            <li><a href={MAPS_URL} target="_blank" rel="noopener noreferrer">{ADDRESS}</a><small>{ADDRESS_NOTE}</small></li>
            <li><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP_DISPLAY}</a></li>
          </ul>
        </div>

        <nav className="footer-col footer-explore" aria-label="Explore" data-reveal style={delay(300)}>
          <h3>Explore</h3>
          <ul>
            <li><a href="#/">Home</a></li>
            <li><a href="#/shop">Shop</a></li>
            <li><a href="#mix">Mix a slushie</a></li>
            <li><a href="#visit">Visit us</a></li>
          </ul>
        </nav>
      </div>

      <div className="footer-bottom" data-reveal style={delay(200)}>
        <p>© {new Date().getFullYear()} {BRAND}</p>
        <p className="footer-love">Support Small Business <Heart className="beat" size={14} fill="currentColor" /></p>
        <button type="button" className="footer-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top <ArrowUp size={16} />
        </button>
      </div>

      <div className="footer-credit" data-reveal="pop" style={delay(250)}>
        <span className="credit-spark" aria-hidden="true"><Sparkles size={18} /></span>
        <span className="credit-copy">
          <strong>Want a website like this one?</strong>
          <small>Site by <b><a href="https://github.com/Lyrixcs-Miles" target="_blank" rel="noopener">Lyrixcs Miles</a> &amp; <a href="https://azhyre.co.za" target="_blank" rel="noopener">AZHYRE</a></b> · {PORTFOLIO_URL.replace('https://', '')}</small>
        </span>
        <a className="credit-cta" href={PORTFOLIO_URL} target="_blank" rel="noopener">Get yours made <ArrowUpRight size={18} /></a>
      </div>
    </footer>
  );
}
