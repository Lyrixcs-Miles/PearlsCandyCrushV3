import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, MapPin, MessageCircle, Minus, Plus, ShoppingBag, Shuffle, Sparkles } from 'lucide-react';
import { FLAVOURS, PRODUCTS, rand, type Product } from './products';
import { FlavourPicker, SlushieCup, flavourName } from './Slushie';
import { ADDRESS, ADDRESS_NOTE, MAPS_URL, WHATSAPP_DISPLAY } from './config';

interface ProductPageProps {
  product: Product;
  onAdd: (product: Product, qty: number, note?: string, quiet?: boolean) => void;
  onBuy: (product: Product, qty: number, note?: string) => void;
  productHref: (product: Product) => string;
}

const QUICK = [1, 3, 5, 10];
const PHONE = '(max-width: 760px)';
const pad = (n: number) => String(n).padStart(2, '0');
const delay = (ms: number) => ({ '--d': `${ms}ms` } as CSSProperties);
const byId = (id: string) => PRODUCTS.find(p => p.id === id)!;
const pick = () => FLAVOURS[Math.floor(Math.random() * FLAVOURS.length)].colour;

export default function ProductPage({ product, onAdd, onBuy, productHref }: ProductPageProps) {
  const [qty, setQty] = useState(1);
  const [top, setTop] = useState(FLAVOURS[3].colour);
  const [bottom, setBottom] = useState(FLAVOURS[0].colour);
  const [barShown, setBarShown] = useState(false);
  // On phones the buy bar stays on screen the whole time, so buying never needs a scroll.
  const [phone, setPhone] = useState(() => window.matchMedia(PHONE).matches);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const buyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQty(1);
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [product.id]);

  // Sticky buy bar: appears once the main buy buttons have scrolled up out of view.
  useEffect(() => {
    const el = buyRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setBarShown(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    observer.observe(el);
    return () => { observer.disconnect(); setBarShown(false); };
  }, [product.id]);

  useEffect(() => {
    const query = window.matchMedia(PHONE);
    const sync = () => setPhone(query.matches);
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  const showBar = barShown || phone;
  const index = PRODUCTS.findIndex(p => p.id === product.id);
  const prev = PRODUCTS[(index - 1 + PRODUCTS.length) % PRODUCTS.length];
  const next = PRODUCTS[(index + 1) % PRODUCTS.length];
  const pair = byId(product.pair);
  const others = PRODUCTS.filter(item => item.id !== product.id);
  const note = product.mixable ? `${flavourName(top)} top, ${flavourName(bottom)} bottom` : undefined;
  const total = rand(product.price * qty);
  const style = { '--hero-tint': product.tint, '--hero-accent': product.accent } as CSSProperties;

  const surprise = () => {
    const first = pick();
    let second = pick();
    while (second === first) second = pick();
    setTop(first);
    setBottom(second);
  };

  return (
    <main className="product" style={style}>
      <a href={`#/shop/${product.id}`} className="back-link"><ArrowLeft size={18} /> Back to the shop</a>

      <section className="product-main" aria-labelledby="product-title">
        {/* The stage stays put and fades between colours; only its contents swap when you change treats. */}
        <div className="product-stage" style={{ '--stage': product.bold, '--len': product.word.length } as CSSProperties}>
          <p className="stage-count" aria-hidden="true">{pad(index + 1)} <span>/ {pad(PRODUCTS.length)}</span></p>
          <p key={`word-${product.id}`} className="stage-word" aria-hidden="true">{product.word}</p>
          <div className="stage-ring" aria-hidden="true" />
          <img key={`photo-${product.id}`} className="stage-photo" src={product.image} alt={product.name} />
          {product.mixable && (
            <div className="stage-mix" aria-hidden="true"><SlushieCup top={top} bottom={bottom} /><small>Your mix</small></div>
          )}
          <p key={`price-${product.id}`} className="stage-sticker" aria-hidden="true"><b>{rand(product.price)}</b><small>each</small></p>
          <a className="stage-nav stage-prev" href={productHref(prev)} aria-label={`Previous treat: ${prev.name}`}><ChevronLeft size={24} /></a>
          <a className="stage-nav stage-next" href={productHref(next)} aria-label={`Next treat: ${next.name}`}><ChevronRight size={24} /></a>
        </div>

        <div key={product.id} className="product-info">
          <p className="eyebrow product-step" style={delay(100)}><Sparkles size={20} /> Pearl’s favourites</p>
          <h1 id="product-title" className="product-step" style={delay(160)} ref={headingRef} tabIndex={-1}>
            {product.name}{product.subtitle && <small>{product.subtitle}</small>}
          </h1>
          <p className="product-price product-step" style={delay(220)}>{rand(product.price)} <small>each</small></p>
          <p className="product-desc product-step" style={delay(280)}>{product.description}</p>

          <ul className="product-inside product-step" style={delay(340)} aria-label="What you get">
            {product.inside.map(item => <li key={item}><Check size={16} strokeWidth={3} /> {item}</li>)}
          </ul>

          {product.mixable && (
            <div className="product-mix product-step" style={delay(400)}>
              <div className="product-mix-head">
                <p className="product-mix-title">Mix your own flavours!</p>
                <button type="button" className="mix-surprise" onClick={surprise}><Shuffle size={16} /> Surprise me</button>
              </div>
              <FlavourPicker label="Top" value={top} onChange={setTop} />
              <FlavourPicker label="Bottom" value={bottom} onChange={setBottom} />
            </div>
          )}

          <div className="product-qty product-step" style={delay(440)}>
            <span className="product-qty-label">How many?</span>
            <div className="qty qty-big" role="group" aria-label="Quantity">
              <button type="button" aria-label="One less" disabled={qty <= 1} onClick={() => setQty(value => Math.max(1, value - 1))}><Minus size={18} /></button>
              <output aria-live="polite">{qty}</output>
              <button type="button" aria-label="One more" disabled={qty >= 50} onClick={() => setQty(value => Math.min(50, value + 1))}><Plus size={18} /></button>
            </div>
            <div className="qty-quick" role="group" aria-label="Quick amounts">
              {QUICK.map(amount => (
                <button key={amount} type="button" aria-pressed={qty === amount} onClick={() => setQty(amount)}>{amount}</button>
              ))}
            </div>
          </div>

          <div className="product-buy product-step" style={delay(500)} ref={buyRef}>
            <button type="button" className="btn btn-primary btn-big btn-shine" onClick={() => onBuy(product, qty, note)}>
              <ShoppingBag size={20} /> Buy now · {total}
            </button>
            <button type="button" className="btn btn-ghost btn-big" onClick={() => onAdd(product, qty, note)}>
              <Plus size={20} /> Add to bag
            </button>
          </div>

          <ul className="product-facts product-step" style={delay(560)}>
            <li>
              <span className="fact-icon fact-green"><MessageCircle size={20} /></span>
              <span><strong>Order on WhatsApp</strong><small>Your bag becomes a ready-to-send message to {WHATSAPP_DISPLAY}</small></span>
            </li>
            <li>
              <span className="fact-icon"><MapPin size={20} /></span>
              <span><strong><a href={MAPS_URL} target="_blank" rel="noopener noreferrer">{ADDRESS}</a></strong><small>{ADDRESS_NOTE}</small></span>
            </li>
          </ul>
        </div>
      </section>

      <section className="product-combo" aria-labelledby="combo-title" data-reveal>
        <div className="combo-pics" aria-hidden="true">
          <img src={product.image} alt="" />
          <span className="combo-plus"><Plus size={22} strokeWidth={3} /></span>
          <img src={pair.image} alt="" />
        </div>
        <div className="combo-copy">
          <p className="eyebrow">Make it a combo</p>
          <h2 id="combo-title">{product.name} + {pair.name}</h2>
          <p>Grab one of each for <b>{rand(product.price + pair.price)}</b>{product.mixable ? ', with the flavours you picked above' : ''}.</p>
        </div>
        <button type="button" className="btn btn-primary btn-big" onClick={() => { onAdd(product, 1, note, true); onBuy(pair, 1); }}>
          Add both · {rand(product.price + pair.price)}
        </button>
      </section>

      <section className="product-more" aria-labelledby="more-title">
        <h2 id="more-title" data-reveal>More treats</h2>
        <ul>
          {others.map((item, i) => (
            <li key={item.id} data-reveal="pop" style={delay(i * 80)}>
              <a href={productHref(item)} style={{ '--tile': item.bold } as CSSProperties}>
                <img src={item.image} alt="" loading="lazy" />
                <span className="tile-name">{item.name}</span>
                <span className="tile-foot"><b>{rand(item.price)}</b><ArrowRight size={20} /></span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className={`buybar${showBar ? ' is-shown' : ''}`} inert={!showBar}>
        <img src={product.image} alt="" />
        <p><strong>{product.name}</strong><small>{qty} × {rand(product.price)}{note ? ` · ${note}` : ''}</small></p>
        <button type="button" className="buybar-add" aria-label={`Add ${qty} to bag`} onClick={() => onAdd(product, qty, note)}><Plus size={20} strokeWidth={2.5} /></button>
        <button type="button" className="btn btn-primary" onClick={() => onBuy(product, qty, note)}><ShoppingBag size={18} /> Buy · {total}</button>
      </div>
    </main>
  );
}
