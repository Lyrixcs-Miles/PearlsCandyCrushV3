import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';
import { PRODUCTS, rand, type Product } from './products';
import { BRAND } from './config';

const COUNT = PRODUCTS.length;
const HALF = Math.floor(COUNT / 2);
const SWIPE_PX = 40;

// Position of each product relative to the one in front: 0 = front, ±1 = sides, ±2 = behind.
const offsetOf = (index: number, active: number) => ((index - active + COUNT + HALF) % COUNT) - HALF;

interface HeroProps {
  onBuy: (product: Product) => void;
  productHref: (product: Product) => string;
}

export default function Hero({ onBuy, productHref }: HeroProps) {
  const [active, setActive] = useState(0);
  const lockRef = useRef(false);
  const lockTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const touchX = useRef<number | null>(null);
  const heroRef = useRef<HTMLElement>(null);

  const go = useCallback((step: number) => {
    if (lockRef.current) return;
    lockRef.current = true;
    setActive(previous => (previous + step + COUNT) % COUNT);
    clearTimeout(lockTimer.current);
    lockTimer.current = setTimeout(() => { lockRef.current = false; }, 520);
  }, []);
  useEffect(() => () => clearTimeout(lockTimer.current), []);

  // Arrow keys rotate the carousel while the hero is on screen and focus isn't in a form control.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      const target = event.target as HTMLElement;
      if (target.closest('input, textarea, select, dialog')) return;
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect || rect.bottom < 80 || rect.top > window.innerHeight * .5) return;
      go(event.key === 'ArrowRight' ? 1 : -1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const product = PRODUCTS[active];
  const style = { '--hero-tint': product.tint, '--hero-accent': product.accent } as CSSProperties;

  return (
    <section ref={heroRef} className="hero" style={style} aria-roledescription="carousel" aria-label="Our treats">
      <p className="hero-brand">{BRAND}</p>

      <div
        className="hero-stage"
        onTouchStart={event => { touchX.current = event.touches[0].clientX; }}
        onTouchEnd={event => {
          if (touchX.current === null) return;
          const distance = event.changedTouches[0].clientX - touchX.current;
          if (Math.abs(distance) > SWIPE_PX) go(distance < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <h1 className="hero-title" aria-label="Candy Crush"><span aria-hidden="true">Candy</span><span aria-hidden="true">Crush</span></h1>
        <div className="hero-glow" aria-hidden="true" />
        {PRODUCTS.map((item, index) => {
          const offset = offsetOf(index, active);
          const side = Math.abs(offset) === 1;
          return (
            <button
              key={item.id}
              type="button"
              className="hero-item"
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

      <div className="hero-bar">
        <div className="hero-info" aria-live="polite">
          <h2>{product.name}{product.subtitle && <small>{product.subtitle}</small>}</h2>
          <span className="hero-price">{rand(product.price)}<small>each</small></span>
        </div>
        <div className="hero-arrows">
          <button type="button" aria-label="Previous treat" onClick={() => go(-1)}><ArrowLeft size={24} /></button>
          <span className="hero-dots" aria-hidden="true">
            {PRODUCTS.map((item, index) => <i key={item.id} className={index === active ? 'on' : ''} />)}
          </span>
          <button type="button" aria-label="Next treat" onClick={() => go(1)}><ArrowRight size={24} /></button>
        </div>
        <div className="hero-actions">
          {product.mixable
            ? <a className="btn btn-primary" href={productHref(product)}><ShoppingBag size={18} /> Mix &amp; buy</a>
            : <button type="button" className="btn btn-primary" onClick={() => onBuy(product)}><ShoppingBag size={18} /> Buy now</button>}
          <a className="btn btn-ghost" href={productHref(product)}>Discover <ArrowRight size={18} /></a>
        </div>
      </div>
    </section>
  );
}
