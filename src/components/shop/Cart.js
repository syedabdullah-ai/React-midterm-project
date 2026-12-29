import { Link } from 'react-router-dom';
import { money, productById } from './catalog';
import { useCart } from './CartContext';

export default function Cart() {
  const { cart, update } = useCart();
  const entries = Object.entries(cart).map(([id, quantity]) => ({ product: productById(id), quantity }));
  const total = entries.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  return <section className="shop-section"><p className="shop-kicker">LOCAL DEMO CART</p><h1>Your cart</h1>
    {entries.length === 0 ? <div className="shop-empty"><h2>Your cart is empty.</h2><p>Explore the catalog and add a sample option to get started.</p><Link className="shop-button" to="/#Products">Browse products</Link></div> :
      <div className="shop-cart-grid"><div>{entries.map(({ product, quantity }) => <article key={product.id} className="shop-cart-row">
        <Link to={'/p-d-' + product.id}><img src={product.image} alt={product.name}/></Link>
        <div><Link to={'/p-d-' + product.id}>{product.name}</Link><p>{money(product.price)} per option</p><div className="shop-qty"><button type="button" aria-label={'Decrease ' + product.name} onClick={() => update(product.id, quantity - 1)}>−</button><span aria-label="Quantity">{quantity}</span><button type="button" disabled={quantity >= 99} aria-label={'Increase ' + product.name} onClick={() => update(product.id, quantity + 1)}>+</button><button type="button" className="shop-remove" onClick={() => update(product.id, 0)} aria-label={'Remove ' + product.name}>Remove</button></div></div><strong>{money(product.price * quantity)}</strong>
      </article>)}</div><aside className="shop-summary"><h2>Order preview</h2><p>Subtotal <strong>{money(total)}</strong></p><div className="shop-note">Demo only. No order is placed and no payment details are collected.</div><Link className="shop-button" to="/#Products">Continue browsing</Link></aside></div>}
  </section>;
}
