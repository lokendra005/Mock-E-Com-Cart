import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { cartService } from '../services/cartService.js';
import { productService } from '../services/productService.js';

// NOTE: Importing products via a local seed to avoid a second fetch; the
// Home route fetches products, but here we only need one. For simplicity,
// we reuse the known mock list client-side.

export default function ProductPage() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  useEffect(() => {
    productService.getProducts().then(setProducts).catch(() => {});
  }, []);
  const product = useMemo(() => products.find((p) => p.id === id), [products, id]);
  const [qty, setQty] = useState(1);
  const { cart, setCart } = useCart();
  const navigate = useNavigate();

  if (!product) return <div className="container">Product not found.</div>;

  const add = async () => {
    try {
      await cartService.addToCart(product.id, qty);
      const updated = await cartService.getCart();
      setCart(updated);
      navigate('/cart?added=1');
    } catch (e) {
      console.error('Add to cart error:', e);
      alert(`Could not add to cart: ${e.message || 'Unknown error'}`);
    }
  };

  const buyNow = async () => {
    try {
      await cartService.addToCart(product.id, qty);
      const updated = await cartService.getCart();
      setCart(updated);
      navigate('/cart?buy=1');
    } catch (e) {
      console.error('Buy now error:', e);
      alert(`Could not add to cart: ${e.message || 'Unknown error'}`);
    }
  };

  // Helper function to get product image URL
  const getProductImage = (product) => {
    if (product.image) {
      if (product.image.startsWith('http')) {
        return product.image;
      }
      return product.image;
    }
    const seed = product.id.charCodeAt(0) + (product.id.charCodeAt(1) || 0);
    return `https://picsum.photos/seed/${seed}/600/600`;
  };

  const [imgError, setImgError] = useState(false);
  const [currentImage, setCurrentImage] = useState(getProductImage(product));
  
  const handleImageError = () => {
    if (!imgError) {
      setImgError(true);
      const seed = product.id.charCodeAt(0) + (product.id.charCodeAt(1) || 0);
      setCurrentImage(`https://picsum.photos/seed/${seed}/600/600`);
    }
  };

  return (
    <div className="container">
      <div className="product-detail">
        <div className="detail-media">
          <div className="product-image-container">
            <img 
              src={currentImage} 
              alt={product.name} 
              className="product-detail-image" 
              loading="lazy"
              onError={handleImageError}
            />
          </div>
        </div>
        <div className="detail-info">
          <h1 className="detail-title">{product.name}</h1>
          <div className="detail-price">${product.price.toFixed(2)}</div>
          {(cart?.items || []).find((i) => i.productId === id)?.qty ? (
            <div className="in-cart-badge">In cart: {(cart.items.find((i) => i.productId === id) || {}).qty}</div>
          ) : null}
          <div className="detail-actions">
            <label className="qty-label">
              <span>Quantity</span>
              <input type="number" min="1" value={qty} onChange={(e) => setQty(parseInt(e.target.value || '1', 10))} />
            </label>
            <button className="add-btn" onClick={add}>Add to Cart</button>
            <button className="checkout-btn" onClick={buyNow}>Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}


