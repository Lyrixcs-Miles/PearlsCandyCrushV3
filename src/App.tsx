import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Heart, MapPin, MessageCircle, Minus, Plus, ShoppingBag, Sparkles, X } from 'lucide-react';
import Logo from './Logo';
import Hero from './Hero';
import ProductPage from './ProductPage';
import { FLAVOURS, PRODUCTS, rand, type Product } from './products';
import { FlavourPicker, SlushieCup, flavourName } from './Slushie';
import { ADDRESS, ADDRESS_NOTE, BRAND, MAPS_URL, TAGLINE, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from './config';

interface BagLine { key: string; productId: string; note?: string; qty: number; }

const BAG_KEY = 'pearls-candy-bag-v2';
const MAX_QTY = 50;
const productById = (id: string) => PRODUCTS.find(p => p.id === id);
const productHref = (product: Product) => `#/treats/${product.id}`;
const routeProduct = () => {
  const match = window.location.hash.match(/^#\/treats\/([\w-]+)$/);
  return match ? productById(match[1]) ?? null : null;
};

function loadBag(): BagLine[] {
  try {
    const saved = JSON.parse(localStorage.getItem(BAG_KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    return saved.filter((line): line is BagLine =>
      line && typeof line.key === 'string' && productById(line.productId) !== undefined
      && Number.isInteger(line.qty) && line.qty > 0 && line.qty <= MAX_QTY);
  } catch { return []; }
}

function whatsappLink(lines: BagLine[], total: number) {
  const items = lines.map(line => {
    const product = productById(line.productId)!;
    return `• ${line.qty} × ${product.name}${line.note ? ` (${line.note})` : ''} = ${rand(product.price * line.qty)}`;
  });
  const message = [`Hi Pearl's! I'd like to order:`, ...items, `Total: ${rand(total)}`].join('\n');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function App() {
  const [product, setProduct] = useState<Product | null>(routeProduct);
  const [bag, setBag] = useState<BagLine[]>(loadBag);
  const [toast, setToast] = useState('');
  const [top, setTop] = useState(FLAVOURS[3].colour);
  const [bottom, setBottom] = useState(FLAVOURS[0].colour);
  const bagRef = useRef<HTMLDialogElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Hash routing: "#/treats/<id>" shows a product page; anything else is the home page
  // (and "#menu", "#mix", "#visit" scroll to that section once home has rendered).
  useEffect(() => {
    const sync = () => {
      const next = routeProduct();
      setProduct(next);
      const id = window.location.hash.slice(1);
      if (!next && id && !id.startsWith('/')) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 30);
      else if (!next) window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  useEffect(() => {
    document.title = product ? `${product.name} | ${BRAND}` : BRAND;
  }, [product]);

  useEffect(() => {
    try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch { /* bag still works for this visit */ }
  }, [bag]);
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const count = bag.reduce((sum, line) => sum + line.qty, 0);
  const total = bag.reduce((sum, line) => sum + productById(line.productId)!.price * line.qty, 0);

  const add = (item: Product, qty = 1, note?: string, quiet = false) => {
    const key = note ? `${item.id}:${note}` : item.id;
    setBag(previous => {
      const existing = previous.find(line => line.key === key);
      if (existing) return previous.map(line => line.key === key ? { ...line, qty: Math.min(MAX_QTY, line.qty + qty) } : line);
      return [...previous, { key, productId: item.id, note, qty: Math.min(MAX_QTY, qty) }];
    });
    if (quiet) return;
    setToast(`${qty > 1 ? `${qty} × ` : ''}${item.name}${note ? ` (${note})` : ''} added to your bag`);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 3200);
  };
  const buy = (item: Product, qty = 1, note?: string) => {
    add(item, qty, note, true);
    setToast('');
    bagRef.current?.showModal();
  };
  const changeQty = (key: string, difference: number) =>
    setBag(previous => previous
      .map(line => line.key === key ? { ...line, qty: Math.min(MAX_QTY, line.qty + difference) } : line)
      .filter(line => line.qty > 0));

  const slushie = PRODUCTS.find(p => p.mixable)!;
  const mixNote = `${flavourName(top)} top, ${flavourName(bottom)} bottom`;

  return (
    <>
      <a className="skip-link" href={product ? '#product-title' : '#menu'}>Skip to content</a>

      <header className="site-header">
        <a href="#/" className="header-logo" aria-label={`${BRAND} home`}><Logo /></a>
        <nav aria-label="Sections">
          <a href="#menu">Menu</a>
          <a href="#mix">Mix a slushie</a>
          <a href="#visit">Visit us</a>
        </nav>
        <button type="button" className="bag-button" onClick={() => bagRef.current?.showModal()} aria-label={`Open your bag, ${count} items`}>
          <ShoppingBag size={20} /><span className="bag-label">Bag</span><span className="bag-count">{count}</span>
        </button>
      </header>

      {product ? (
        <ProductPage product={product} onAdd={(item, qty, note) => add(item, qty, note)} onBuy={buy} productHref={productHref} />
      ) : (
        <main>
          <Hero onBuy={item => buy(item)} productHref={productHref} />

          <section id="menu" className="menu" aria-labelledby="menu-title">
            <div className="section-head">
              <p className="eyebrow"><Sparkles size={16} /> The menu</p>
              <h2 id="menu-title">Pick your treats</h2>
            </div>
            <ul className="menu-grid">
              {PRODUCTS.map(item => (
                <li key={item.id} className={`card${item.id === 'ice-pops' ? ' card-wide' : ''}`}>
                  <a className="card-photo" href={productHref(item)} style={{ background: item.panel }} aria-label={`More about ${item.name}`}>
                    <img src={item.image} alt={item.name} loading="lazy" />
                    <span className="card-price">{rand(item.price)}<small>each</small></span>
                  </a>
                  <div className="card-body">
                    <h3><a href={productHref(item)}>{item.name}</a>{item.subtitle && <span> ({item.subtitle})</span>}</h3>
                    <p>{item.description}</p>
                    <div className="card-actions">
                      {item.mixable
                        ? <a href="#mix" className="btn btn-primary">Choose flavours <ArrowRight size={18} /></a>
                        : <button type="button" className="btn btn-primary" onClick={() => add(item)}><Plus size={18} /> Add to bag</button>}
                      <a href={productHref(item)} className="card-more">Discover</a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section id="mix" className="mix" aria-labelledby="mix-title">
            <div className="mix-copy">
              <p className="badge">Slushies · {rand(slushie.price)} each</p>
              <h2 id="mix-title">Mix your own flavours!</h2>
              <p className="mix-hint">Choose a flavour for the top and another for the bottom.</p>
              <FlavourPicker label="Top" value={top} onChange={setTop} />
              <FlavourPicker label="Bottom" value={bottom} onChange={setBottom} />
              <button type="button" className="btn btn-primary btn-big" onClick={() => add(slushie, 1, mixNote)}>
                <Plus size={20} /> Add slushie · {rand(slushie.price)}
              </button>
            </div>
            <div className="mix-visual"><SlushieCup top={top} bottom={bottom} /></div>
          </section>
        </main>
      )}

      <section id="visit" className="visit" aria-labelledby="visit-title">
        <h2 id="visit-title">Come say hi</h2>
        <div className="visit-grid">
          <a className="visit-card" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
            <MapPin size={30} />
            <span><strong>{ADDRESS}</strong><small>{ADDRESS_NOTE}</small></span>
          </a>
          <a className="visit-card" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={30} />
            <span><strong>WhatsApp {WHATSAPP_DISPLAY}</strong><small>Send us your order</small></span>
          </a>
        </div>
        <p className="support">Support Small Business <Heart size={20} fill="currentColor" /></p>
      </section>

      <footer className="site-footer">
        <Logo className="footer-logo" />
        <p>{TAGLINE} ♡</p>
        <p className="footer-small">© {new Date().getFullYear()} {BRAND}</p>
      </footer>

      <div className={`toast${toast ? ' toast-show' : ''}`} role="status" aria-live="polite">
        {toast && <>{toast}<button type="button" onClick={() => bagRef.current?.showModal()}>View bag</button></>}
      </div>

      <dialog ref={bagRef} className="bag" aria-labelledby="bag-title" onClick={event => { if (event.target === event.currentTarget) bagRef.current?.close(); }}>
        <div className="bag-inner">
          <header>
            <h2 id="bag-title">Your bag <span>({count})</span></h2>
            <button type="button" className="icon-button" aria-label="Close bag" onClick={() => bagRef.current?.close()}><X size={22} /></button>
          </header>

          {bag.length === 0 ? (
            <div className="bag-empty">
              <ShoppingBag size={40} />
              <p>Your bag is empty.</p>
              <a href="#menu" className="btn btn-primary" onClick={() => bagRef.current?.close()}>Browse the menu</a>
            </div>
          ) : (
            <>
              <ul className="bag-lines">
                {bag.map(line => {
                  const item = productById(line.productId)!;
                  return (
                    <li key={line.key}>
                      <img src={item.image} alt="" style={{ background: item.panel }} />
                      <div className="bag-line-info">
                        <strong>{item.name}</strong>
                        {line.note && <small>{line.note}</small>}
                        <span>{rand(item.price * line.qty)}{line.qty > 1 && <em> · {rand(item.price)} each</em>}</span>
                      </div>
                      <div className="qty">
                        <button type="button" aria-label={`Remove one ${item.name}`} onClick={() => changeQty(line.key, -1)}><Minus size={16} /></button>
                        <output aria-label={`${item.name} quantity`}>{line.qty}</output>
                        <button type="button" aria-label={`Add one ${item.name}`} disabled={line.qty >= MAX_QTY} onClick={() => changeQty(line.key, 1)}><Plus size={16} /></button>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="bag-total"><span>Total</span><strong>{rand(total)}</strong></div>
              <a className="btn btn-whatsapp" href={whatsappLink(bag, total)} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={20} /> Send order on WhatsApp
              </a>
              <p className="bag-note">Opens WhatsApp with your order filled in, ready to send to {WHATSAPP_DISPLAY}.</p>
              <button type="button" className="bag-clear" onClick={() => setBag([])}>Empty bag</button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
