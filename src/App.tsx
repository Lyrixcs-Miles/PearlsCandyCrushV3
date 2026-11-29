import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowRight, MessageCircle, Minus, Plus, ShoppingBag, Sparkles, X } from 'lucide-react';
import Logo from './Logo';
import Landing from './Landing';
import Shop from './Shop';
import ProductPage from './ProductPage';
import { SiteFooter, Ticker, VisitSection } from './Visit';
import { FLAVOURS, PRODUCTS, rand, type Product } from './products';
import { FlavourPicker, SlushieCup, flavourName } from './Slushie';
import { BRAND, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from './config';

interface BagLine { key: string; productId: string; note?: string; qty: number; }
type Route = { page: 'landing' } | { page: 'shop'; id?: string } | { page: 'product'; product: Product };

const BAG_KEY = 'pearls-candy-bag-v3';
const MAX_QTY = 50;
const productById = (id: string) => PRODUCTS.find(p => p.id === id);
const productHref = (product: Product) => `#/treats/${product.id}`;

// "#/" landing · "#/shop" or "#/shop/<id>" carousel · "#/treats/<id>" product page.
function readRoute(): Route {
  const hash = window.location.hash;
  const treat = hash.match(/^#\/treats\/([\w-]+)$/);
  const found = treat ? productById(treat[1]) : undefined;
  if (found) return { page: 'product', product: found };
  const shop = hash.match(/^#\/shop(?:\/([\w-]+))?$/);
  if (shop) return { page: 'shop', id: shop[1] };
  return { page: 'landing' };
}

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
  const [route, setRoute] = useState<Route>(readRoute);
  const [bag, setBag] = useState<BagLine[]>(loadBag);
  const [toast, setToast] = useState('');
  const [top, setTop] = useState(FLAVOURS[3].colour);
  const [bottom, setBottom] = useState(FLAVOURS[0].colour);
  const bagRef = useRef<HTMLDialogElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const headerRef = useRef<HTMLElement>(null);
  const [nav, setNav] = useState({ scrolled: false, hidden: false });

  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      // Plain section links ("#mix", "#visit", "#menu") scroll on the current page when the
      // section is there; otherwise they open the landing page and scroll there.
      if (id && !id.startsWith('/')) {
        const here = document.getElementById(id);
        if (here) { here.scrollIntoView(); return; }
        setRoute({ page: 'landing' });
        setTimeout(() => document.getElementById(id)?.scrollIntoView(), 30);
        return;
      }
      setRoute(readRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  useEffect(() => {
    document.title = route.page === 'product' ? `${route.product.name} | ${BRAND}` : route.page === 'shop' ? `Shop | ${BRAND}` : BRAND;
  }, [route]);

  // Scroll-reveal: elements marked data-reveal fade/slide in the first time they come into view.
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('is-visible')); return; }
    document.documentElement.classList.add('reveal-ready');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [route]);

  useEffect(() => {
    try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch { /* bag still works for this visit */ }
  }, [bag]);
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  // Nav: firms up once the page scrolls, tucks away while scrolling down, slides back on the way up,
  // and fills a little progress line as you read.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const room = document.documentElement.scrollHeight - window.innerHeight;
      headerRef.current?.style.setProperty('--progress', room > 0 ? String(Math.min(1, y / room)) : '0');
      const delta = y - lastY;
      if (y > 16 && Math.abs(delta) < 8) return;
      lastY = y;
      const scrolled = y > 16;
      const hidden = y > 180 && delta > 0;
      setNav(prev => (prev.scrolled === scrolled && prev.hidden === hidden ? prev : { scrolled, hidden }));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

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

  const menu = (
    <section id="menu" className="menu" aria-labelledby="menu-title">
      <div className="section-head">
        <p className="eyebrow"><Sparkles size={16} /> The full menu</p>
        <h2 id="menu-title">All the treats</h2>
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
                  ? <a href={productHref(item)} className="btn btn-primary">Choose flavours <ArrowRight size={18} /></a>
                  : <button type="button" className="btn btn-primary" onClick={() => add(item)}><Plus size={18} /> Add to bag</button>}
                <a href={productHref(item)} className="card-more">Discover</a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );

  const mixer = (
    <section id="mix" className="mix" aria-labelledby="mix-title">
      <div className="mix-copy">
        <p className="badge" data-reveal>Slushies · {rand(slushie.price)} each</p>
        <h2 id="mix-title" data-reveal style={{ '--d': '80ms' } as CSSProperties}>Mix your own flavours!</h2>
        <p className="mix-hint" data-reveal style={{ '--d': '160ms' } as CSSProperties}>Choose a flavour for the top and another for the bottom.</p>
        <div data-reveal style={{ '--d': '240ms' } as CSSProperties}>
          <FlavourPicker label="Top" value={top} onChange={setTop} />
          <FlavourPicker label="Bottom" value={bottom} onChange={setBottom} />
        </div>
        <button type="button" className="btn btn-primary btn-big" data-reveal="pop" style={{ '--d': '340ms' } as CSSProperties} onClick={() => add(slushie, 1, mixNote)}>
          <Plus size={20} /> Add slushie · {rand(slushie.price)}
        </button>
      </div>
      <div className="mix-visual" data-reveal="right" style={{ '--d': '120ms' } as CSSProperties}><SlushieCup top={top} bottom={bottom} /></div>
    </section>
  );

  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>

      <header ref={headerRef} className={`site-header${route.page === 'shop' ? ' site-header-shop' : ''}${nav.scrolled ? ' is-scrolled' : ''}${nav.hidden ? ' is-hidden' : ''}`}>
        <a href="#/" className="header-logo" aria-label={`${BRAND} home`}><Logo /></a>
        <nav aria-label="Sections">
          <a href="#/shop" aria-current={route.page === 'shop' ? 'page' : undefined}>Shop</a>
          <a href="#mix">Mix a slushie</a>
          <a href="#visit">Visit us</a>
        </nav>
        <button type="button" className="bag-button" onClick={() => bagRef.current?.showModal()} aria-label={`Open your bag, ${count} items`}>
          <ShoppingBag size={20} /><span className="bag-label">Bag</span><span key={count} className="bag-count">{count}</span>
        </button>
      </header>

      <div id="content">
        {route.page === 'product' ? (
          <ProductPage product={route.product} onAdd={(item, qty, note, quiet) => add(item, qty, note, quiet)} onBuy={buy} productHref={productHref} />
        ) : route.page === 'shop' ? (
          <main>
            <Shop startId={route.id} onBuy={item => buy(item)} productHref={productHref} />
            {menu}
          </main>
        ) : (
          <main>
            <Landing />
            {mixer}
          </main>
        )}
      </div>

      <Ticker />
      <VisitSection />
      <SiteFooter />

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
              <a href="#/shop" className="btn btn-primary" onClick={() => bagRef.current?.close()}>Go to the shop</a>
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
