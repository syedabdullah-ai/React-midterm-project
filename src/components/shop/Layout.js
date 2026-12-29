import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { BsCart4, BsMenuButtonWide } from 'react-icons/bs';
import { useCart } from './CartContext';

export default function Layout() {
  const { count } = useCart();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
    if (location.hash) {
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
    } else window.scrollTo(0, 0);
  }, [location]);
  return <div className="shop">
    <a href="#main-content" className="shop-skip">Skip to content</a>
    <header className="shop-header">
      <nav className="shop-nav" aria-label="Main navigation">
        <Link to="/" className="shop-brand"><span className="shop-mark" aria-hidden="true">AE</span><span>Abdullah Express<small>React coursework demo</small></span></Link>
        <button type="button" className="shop-menu" aria-expanded={open} aria-controls="shop-navigation" onClick={() => setOpen(!open)} aria-label="Toggle menu"><BsMenuButtonWide aria-hidden="true"/></button>
        <div id="shop-navigation" className={'shop-links' + (open ? ' is-open' : '')}>
          <Link to="/#Products">Products</Link><Link to="/#Features">Features</Link><Link to="/support">Support</Link>
        </div>
        <Link to="/cart" className="shop-cart" aria-label={'Demo cart, ' + count + ' items'}><BsCart4 aria-hidden="true"/> <span>Cart</span><b>{count}</b></Link>
      </nav>
    </header>
    <main id="main-content" className="shop-main"><Outlet/></main>
    <footer className="shop-footer">
      <div><strong>Abdullah Express</strong><p>A React learning project showcasing a delivery catalog, product routes and a local demo cart.</p></div>
      <div><strong>Explore</strong><Link to="/#Products">Products</Link><Link to="/#Features">Features</Link><Link to="/support">Support</Link></div>
      <div><strong>Demo only</strong><p>No live orders, account service, payment or support messages are processed.</p></div>
    </footer>
  </div>;
}
