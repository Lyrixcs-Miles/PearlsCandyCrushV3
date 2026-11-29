import { useEffect, useRef, type CSSProperties } from 'react';
import { ArrowRight, Heart } from 'lucide-react';
import { PRODUCTS } from './products';
import { BRAND, TAGLINE } from './config';

const image = (id: string) => PRODUCTS.find(p => p.id === id)!.image;

// Letters drop in one by one; the index staggers each letter's start.
const Word = ({ text, start }: { text: string; start: number }) => (
  <span className="landing-word">
    {[...text].map((letter, i) => <span key={i} className="landing-letter" style={{ '--i': start + i } as CSSProperties}>{letter}</span>)}
  </span>
);

// Sugar sparkles drifting up behind the treats (decorative).
const SPARKLES = Array.from({ length: 14 }, (_, i) => ({
  x: 4 + ((i * 37) % 92),
  size: 8 + ((i * 5) % 12),
  colour: ['#E50862', '#FB6600', '#FAD002', '#0086F2', '#52C5FB', '#F25C94', '#ffffff'][i % 7],
  duration: 7 + ((i * 3) % 7),
  delay: -((i * 1.9) % 12),
}));

// Full-screen welcome in the style of the "CANDY CRUSH" poster.
export default function Landing() {
  const ref = useRef<HTMLElement>(null);

  // Gentle parallax that follows the mouse (skipped for touch screens and reduced motion).
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--px', (((event.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3));
        el.style.setProperty('--py', (((event.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3));
      });
    };
    const onLeave = () => { el.style.setProperty('--px', '0'); el.style.setProperty('--py', '0'); };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => { cancelAnimationFrame(frame); el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave); };
  }, []);

  return (
    <section ref={ref} className="landing" aria-labelledby="landing-title">
      <p className="landing-brand">{BRAND}</p>

      <div className="landing-stage" aria-hidden="true">
        <div className="landing-sparkles">
          {SPARKLES.map((s, i) => (
            <i key={i} style={{ left: `${s.x}%`, width: s.size, height: s.size, background: s.colour, animationDuration: `${s.duration}s`, animationDelay: `${s.delay}s` }} />
          ))}
        </div>
        <p className="landing-title"><Word text="Candy" start={0} /><Word text="Crush" start={5} /></p>
        <img className="landing-cupcake" src={image('cupcake-cup')} alt="" />
        <img className="landing-cup" src={image('sweets-cup')} alt="" />
        <img className="landing-skewer" src={image('sweet-skewer')} alt="" />
      </div>

      <div className="landing-foot">
        <h1 id="landing-title" className="landing-tagline">{TAGLINE} <Heart className="beat" size={22} /></h1>
        <div className="landing-actions">
          <a href="#/shop" className="btn btn-primary btn-big btn-shine">Shop the treats <ArrowRight size={20} /></a>
          <a href="#mix" className="btn btn-ghost btn-big">Mix a slushie</a>
        </div>
      </div>
    </section>
  );
}
