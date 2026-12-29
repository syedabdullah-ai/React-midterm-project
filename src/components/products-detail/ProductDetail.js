import { Link } from 'react-router-dom';
import { BsArrowLeft, BsCart4 } from 'react-icons/bs';
import { money, productById } from '../shop/catalog';
import { useCart } from '../shop/CartContext';

export default function ProductDetail({ id }) {
  const product = productById(id);
  const { add } = useCart();
  return <section className="shop-section">
    <Link className="shop-back" to="/#Products"><BsArrowLeft aria-hidden="true"/> All products</Link>
    <article className="shop-detail">
      <img src={product.image} alt={product.name}/>
      <div><p className="shop-kicker">SAMPLE OPTION {String(product.id).padStart(2, '0')}</p><h1>{product.name}</h1>
        <p className="shop-price">From {money(product.price)}</p><p>One of the original sample express delivery options. Add it to your local demo cart to review selections and quantities.</p>
        <div className="shop-note">Illustrative starting price only. Delivery details, taxes and actual booking are not connected to a backend.</div>
        <div className="shop-card-actions"><button className="shop-button" type="button" onClick={() => add(product.id)}><BsCart4 aria-hidden="true"/> Add to cart</button><Link className="shop-secondary" to="/cart">View cart</Link></div>
      </div>
    </article>
  </section>;
}
