import { ArrowRight, Heart } from 'lucide-react';
import { PRODUCTS } from './products';
import { BRAND, TAGLINE } from './config';

const image = (id: string) => PRODUCTS.find(p => p.id === id)!.image;

// Full-screen welcome in the style of the "CANDY CRUSH" poster.
export default function Landing() {
  return (
    <section className="landing" aria-labelledby="landing-title">
      <p className="landing-brand">{BRAND}</p>

      <div className="landing-stage" aria-hidden="true">
        <p className="landing-title"><span>Candy</span><span>Crush</span></p>
        <img className="landing-cupcake" src={image('cupcake-cup')} alt="" />
        <img className="landing-cup" src={image('sweets-cup')} alt="" />
        <img className="landing-skewer" src={image('sweet-skewer')} alt="" />
      </div>

      <div className="landing-foot">
        <h1 id="landing-title" className="landing-tagline">{TAGLINE} <Heart size={22} /></h1>
        <div className="landing-actions">
          <a href="#/shop" className="btn btn-primary btn-big">Shop the treats <ArrowRight size={20} /></a>
          <a href="#mix" className="btn btn-ghost btn-big">Mix a slushie</a>
        </div>
      </div>
    </section>
  );
}
