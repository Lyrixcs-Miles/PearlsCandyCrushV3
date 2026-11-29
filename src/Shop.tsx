import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';
import { PRODUCTS, rand, type Product } from './products';

const COUNT = PRODUCTS.length;
const HALF = Math.floor(COUNT / 2);
const SWIPE_PX = 40;
const offsetOf = (index: number, active: number) => ((index - active + COUNT + HALF) % COUNT) - HALF;

interface ShopProps {
  startId?: string;
  onBuy: (product: Product) => void;
  productHref: (product: Product) => string;
}

// Full-screen product carousel: bold colour per treat, giant word behind, the treat in front.
export default function Shop({ startId, onBuy, productHref }: ShopProps) {
  const [active, setActive] = useState(() => Math.max(0, PRODUCTS.findIndex(p => p.id === startId)));
  const lockRef = useRef(false);
  const lockTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const touchX = useRef<number | null>(null);
  const product = PRODUCTS[active];

  const go = useCallback((step: number) => {
    if (lockRef.current) return;
    lockRef.current = true;
    setActive(previous => (previous + step + COUNT) % COUNT);
    clearTimeout(lockTimer.current);
    lockTimer.current = setTimeout(() => { lockRef.current = false; }, 520);
  }, []);
  useEffect(() => () => clearTimeout(lockTimer.current), []);

  // Keep the address pointing at the treat in front, so "Back to the shop" returns here.
  useEffect(() => {
    history.replaceState(null, '', `#/shop/${product.id}`);
  }, [product.id]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if ((event.target as HTMLElement).closest('input, textarea, select, dialog')) return;
      if (window.scrollY > window.innerHeight * .5) return;
      go(event.key === 'ArrowRight' ? 1 : -1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const style = { '--shop-bg': product.bold } as CSSProperties;

  return (
    <section className="shop" style={style} aria-roledescription="carousel" aria-label="Shop our treats">
      <div className="shop-grain" aria-hidden="true" />

      <div className="shop-dots" role="group" aria-label="Choose a treat">
        {PRODUCTS.map((item, index) => (
          <button key={item.id} type="button" aria-label={`Show ${item.name}`} aria-pressed={index === active}
            style={{ background: item.panel }} onClick={() => { if (index !== active) { setActive(index); } }}>
            <img src={item.image} alt="" />
          </button>
        ))}
      </div>

      <div
        className="shop-stage"
        onTouchStart={event => { touchX.current = event.touches[0].clientX; }}
        onTouchEnd={event => {
          if (touchX.current === null) return;
          const distance = event.changedTouches[0].clientX - touchX.current;
          if (Math.abs(distance) > SWIPE_PX) go(distance < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <p className="shop-word" aria-hidden="true" key={product.id} style={{ '--len': product.word.length } as CSSProperties}>{product.word}</p>
        {PRODUCTS.map((item, index) => {
          const offset = offsetOf(index, active);
          const side = Math.abs(offset) === 1;
          return (
            <button
              key={item.id}
              type="button"
              className="carousel-item"
              data-offset={offset}
              tabIndex={side ? 0 : -1}
              aria-hidden={offset !== 0 && !side}
              aria-label={offset === 0 ? `${item.name}, ${rand(item.price)}` : `Show ${item.name}`}
              onClick={() => { if (offset !== 0) go(offset > 0 ? 1 : -1); }}
            >
              <img src={item.image} alt="" draggable={false} />
            </button>
          );
        })}
      </div>

      <div className="shop-bar">
        <div className="shop-info" aria-live="polite">
          <p className="shop-count">{String(active + 1).padStart(2, '0')} / {String(COUNT).padStart(2, '0')}</p>
          <h1>{product.name}{product.subtitle && <small>{product.subtitle}</small>}</h1>
          <p className="shop-desc">{product.description}</p>
          <div className="shop-buy">
            <span className="shop-price">{rand(product.price)}<small>each</small></span>
            {product.mixable
              ? <a className="btn btn-light" href={productHref(product)}><ShoppingBag size={18} /> Mix &amp; buy</a>
              : <button type="button" className="btn btn-light" onClick={() => onBuy(product)}><ShoppingBag size={18} /> Buy now</button>}
          </div>
        </div>

        <div className="shop-arrows">
          <button type="button" aria-label="Previous treat" onClick={() => go(-1)}><ArrowLeft size={26} /></button>
          <button type="button" aria-label="Next treat" onClick={() => go(1)}><ArrowRight size={26} /></button>
        </div>

        <a className="shop-discover" href={productHref(product)}>Discover it <ArrowRight /></a>
      </div>
    </section>
  );
}
