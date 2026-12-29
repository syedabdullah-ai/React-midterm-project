import { Link } from 'react-router-dom';
import { Carousel } from 'react-bootstrap';
import { BsCart4, BsArrowRight, BsTruck, BsBoxSeam, BsArrowRepeat } from 'react-icons/bs';
import { products, money } from '../shop/catalog';
import { useCart } from '../shop/CartContext';

const asset = name => process.env.PUBLIC_URL + '/assets/images/home/' + name;

export default function Home() {
  const { add } = useCart();
  return <>
    <section className="shop-hero">
      <div><p className="shop-kicker">EXPLORE • SELECT • PLAN</p><h1>Delivering excellence,<br/>one package at a time.</h1><p>Browse the original delivery catalog and explore a sample shopping journey, from product details to your local cart.</p><Link className="shop-button" to="/#Products">Browse products <BsArrowRight aria-hidden="true"/></Link><small>Educational demonstration · no real shipments</small></div>
      <img src={asset('banner-image.jpg')} alt="Delivery catalog banner"/>
    </section>
    <section id="Products" className="shop-section">
      <div className="shop-section-intro"><div><p className="shop-kicker">THE CATALOG</p><h2>Our products</h2><p>Explore the ten original sample options. Prices are illustrative.</p></div><span className="shop-pill">{products.length} options</span></div>
      <div className="shop-grid">
        {products.map(product => <article className="shop-card" key={product.id}>
          <Link to={'/p-d-' + product.id} className="shop-img-link"><img src={product.image} alt={product.name} loading="lazy"/></Link>
          <div className="shop-card-body"><p className="shop-kicker">SAMPLE OPTION {String(product.id).padStart(2, '0')}</p><h3>{product.name}</h3><p className="shop-price">From {money(product.price)}</p><div className="shop-card-actions"><Link className="shop-secondary" to={'/p-d-' + product.id} aria-label={'Product details for ' + product.name}>Details</Link><button className="shop-button" type="button" onClick={() => add(product.id)} aria-label={'Add ' + product.name + ' to cart'}><BsCart4 aria-hidden="true"/> Add</button></div></div>
        </article>)}
      </div>
    </section>
    <section id="Features" className="shop-section shop-features">
      <div className="shop-section-intro"><div><p className="shop-kicker">FEATURES</p><h2>A simple shopping journey</h2></div></div>
      <div className="shop-feature-grid">
        <article><BsTruck aria-hidden="true"/><h3>Delivery catalog</h3><p>Choose an option and check its sample details.</p></article>
        <article><BsBoxSeam aria-hidden="true"/><h3>Local cart</h3><p>Review selected items and quantities in your browser.</p></article>
        <article><BsArrowRepeat aria-hidden="true"/><h3>Flexible planning</h3><p>Change or remove an option before reviewing your total.</p></article>
      </div>
      <Carousel interval={null} slide={false} className="shop-carousel" aria-label="Original feature images">
        {['f1.avif', 'f2.png', 'f3.png'].map((name, index) => <Carousel.Item key={name}><img src={asset(name)} alt={'Original feature illustration ' + (index + 1)} loading="lazy"/></Carousel.Item>)}
      </Carousel>
      <div className="shop-feature-grid shop-originals">{['fp1.png', 'fp2.png', 'fp3.avif'].map((name, index) => <article key={name}><img src={asset(name)} alt={'Original featured image ' + (index + 1)} loading="lazy"/><h3>Featured option {index + 1}</h3></article>)}</div>
    </section>
  </>;
}
