import { ArrowUp, Heart, MapPin, MessageCircle, Navigation, ShoppingBag, Sparkles } from 'lucide-react';
import Logo from './Logo';
import { PRODUCTS, rand } from './products';
import { ADDRESS, ADDRESS_NOTE, BRAND, MAPS_URL, TAGLINE, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from './config';

const image = (id: string) => PRODUCTS.find(p => p.id === id)!.image;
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
          <p className="visit-eyebrow"><Sparkles size={18} /> Find us in Orlando West</p>
          <h2 id="visit-title">Come say hi</h2>
          <p className="visit-lede">Pop in for an ice-cold slushie, or send us your order on WhatsApp.</p>

          <ul className="visit-contacts">
            <li>
              <span className="visit-icon"><MapPin size={24} /></span>
              <span><strong>{ADDRESS}</strong><small>{ADDRESS_NOTE}</small></span>
            </li>
            <li>
              <span className="visit-icon visit-icon-green"><MessageCircle size={24} /></span>
              <span><strong>WhatsApp {WHATSAPP_DISPLAY}</strong><small>Orders and questions</small></span>
            </li>
          </ul>

          <div className="visit-actions">
            <a className="btn btn-light" href={MAPS_URL} target="_blank" rel="noopener noreferrer"><Navigation size={18} /> Get directions</a>
            <a className="btn btn-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Chat on WhatsApp</a>
          </div>

          <ol className="visit-steps" aria-label="How to order">
            <li><b>1</b><span>Pick your treats</span></li>
            <li><b>2</b><span>Send it on WhatsApp</span></li>
            <li><b>3</b><span>Enjoy!</span></li>
          </ol>
        </div>

        <div className="visit-visual">
          <img className="visit-float visit-float-slushie" src={image('slushie')} alt="" aria-hidden="true" />
          <a className="visit-map" href={MAPS_URL} target="_blank" rel="noopener noreferrer" aria-label="Open the shop location in Google Maps">
            <MapCard />
            <span className="visit-map-cta"><Navigation size={16} /> Open in Maps</span>
          </a>
          <img className="visit-float visit-float-ice" src={image('ice-pops')} alt="" aria-hidden="true" />
        </div>
      </div>
      <p className="support">Support Small Business <Heart size={22} fill="currentColor" /></p>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Logo className="footer-logo" />
          <p className="footer-tagline">{TAGLINE} ♡</p>
          <a className="btn btn-primary" href="#/shop"><ShoppingBag size={18} /> Shop the treats</a>
        </div>

        <nav className="footer-col" aria-label="Treats">
          <h3>Treats</h3>
          <ul>
            {PRODUCTS.map(item => (
              <li key={item.id}><a href={`#/treats/${item.id}`}><span>{item.name}</span><b>{rand(item.price)}</b></a></li>
            ))}
          </ul>
        </nav>

        <div className="footer-col">
          <h3>Find us</h3>
          <ul>
            <li><a href={MAPS_URL} target="_blank" rel="noopener noreferrer">{ADDRESS}</a><small>{ADDRESS_NOTE}</small></li>
            <li><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP_DISPLAY}</a></li>
          </ul>
        </div>

        <nav className="footer-col" aria-label="Explore">
          <h3>Explore</h3>
          <ul>
            <li><a href="#/">Home</a></li>
            <li><a href="#/shop">Shop</a></li>
            <li><a href="#mix">Mix a slushie</a></li>
            <li><a href="#visit">Visit us</a></li>
          </ul>
        </nav>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {BRAND}</p>
        <p className="footer-love">Support Small Business <Heart size={14} fill="currentColor" /></p>
        <button type="button" className="footer-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
}
