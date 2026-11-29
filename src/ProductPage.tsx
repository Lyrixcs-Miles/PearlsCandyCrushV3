import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react';
import { FLAVOURS, PRODUCTS, rand, type Product } from './products';
import { FlavourPicker, SlushieCup, flavourName } from './Slushie';
import { WHATSAPP_DISPLAY } from './config';

interface ProductPageProps {
  product: Product;
  onAdd: (product: Product, qty: number, note?: string) => void;
  onBuy: (product: Product, qty: number, note?: string) => void;
  productHref: (product: Product) => string;
}

export default function ProductPage({ product, onAdd, onBuy, productHref }: ProductPageProps) {
  const [qty, setQty] = useState(1);
  const [top, setTop] = useState(FLAVOURS[3].colour);
  const [bottom, setBottom] = useState(FLAVOURS[0].colour);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setQty(1);
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [product.id]);

  const note = product.mixable ? `${flavourName(top)} top, ${flavourName(bottom)} bottom` : undefined;
  const others = PRODUCTS.filter(item => item.id !== product.id);
  const style = { '--hero-tint': product.tint, '--hero-accent': product.accent } as CSSProperties;

  return (
    <main className="product" style={style}>
      <a href={`#/shop/${product.id}`} className="back-link"><ArrowLeft size={18} /> Back to the shop</a>

      <section className="product-main" aria-labelledby="product-title">
        <div className="product-photo">
          <div className="hero-glow" aria-hidden="true" />
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-info">
          <p className="eyebrow">Pearl’s favourites</p>
          <h1 id="product-title" ref={headingRef} tabIndex={-1}>
            {product.name}{product.subtitle && <small>{product.subtitle}</small>}
          </h1>
          <p className="product-price">{rand(product.price)} <small>each</small></p>
          <p className="product-desc">{product.description}</p>

          {product.mixable && (
            <div className="product-mix">
              <div className="product-mix-cup"><SlushieCup top={top} bottom={bottom} /></div>
              <div>
                <p className="product-mix-title">Mix your own flavours!</p>
                <FlavourPicker label="Top" value={top} onChange={setTop} />
                <FlavourPicker label="Bottom" value={bottom} onChange={setBottom} />
              </div>
            </div>
          )}

          <div className="product-buy">
            <div className="qty qty-big" role="group" aria-label="Quantity">
              <button type="button" aria-label="One less" disabled={qty <= 1} onClick={() => setQty(value => Math.max(1, value - 1))}><Minus size={18} /></button>
              <output aria-live="polite">{qty}</output>
              <button type="button" aria-label="One more" disabled={qty >= 50} onClick={() => setQty(value => Math.min(50, value + 1))}><Plus size={18} /></button>
            </div>
            <button type="button" className="btn btn-primary btn-big" onClick={() => onBuy(product, qty, note)}>
              <ShoppingBag size={20} /> Buy now · {rand(product.price * qty)}
            </button>
            <button type="button" className="btn btn-ghost btn-big" onClick={() => onAdd(product, qty, note)}>
              <Plus size={20} /> Add to bag
            </button>
          </div>

          <div className="product-how">
            <MessageCircle size={22} />
            <p><strong>How ordering works:</strong> your bag becomes a WhatsApp message to Pearl’s on {WHATSAPP_DISPLAY}, ready for you to send.</p>
          </div>
        </div>
      </section>

      <section className="product-more" aria-labelledby="more-title">
        <h2 id="more-title">More treats</h2>
        <ul>
          {others.map(item => (
            <li key={item.id}>
              <a href={productHref(item)} style={{ background: item.panel }}>
                <img src={item.image} alt="" loading="lazy" />
                <span>{item.name}<b>{rand(item.price)}</b></span>
                <ArrowRight size={20} />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
