import React from 'react';

// Helper function to get product image URL
function getProductImage(item) {
  if (item.image) {
    if (item.image.startsWith('http')) {
      return item.image;
    }
    return item.image;
  }
  // Fallback to placeholder based on product ID
  const seed = item.productId.charCodeAt(0) + (item.productId.charCodeAt(1) || 0);
  return `https://picsum.photos/seed/${seed}/200/200`;
}

function CartItemImage({ item }) {
  const [imgError, setImgError] = React.useState(false);
  const [currentImage, setCurrentImage] = React.useState(getProductImage(item));
  
  const handleImageError = () => {
    if (!imgError) {
      setImgError(true);
      const seed = item.productId.charCodeAt(0) + (item.productId.charCodeAt(1) || 0);
      setCurrentImage(`https://picsum.photos/seed/${seed}/200/200`);
    }
  };
  
  return (
    <img 
      src={currentImage} 
      alt={item.name} 
      className="cart-product-image" 
      loading="lazy"
      onError={handleImageError}
    />
  );
}

export default function Cart({ cart, onAdd, onRemove }) {
  const items = cart?.items || [];
  const total = cart?.total || 0;

  return (
    <div className="cart">
      <h2 className="cart-heading">Shopping Cart</h2>
      {items.length === 0 ? (
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <div className="muted">Your cart is empty.</div>
        </div>
      ) : (
        <ul className="cart-list">
          {items.map((i) => {
            return (
              <li key={i.productId} className="cart-item">
                <div className="cart-item-image">
                  <CartItemImage item={i} />
                </div>
                <div className="cart-item-info">
                  <div className="cart-title">{i.name}</div>
                  <div className="cart-price">${i.price.toFixed(2)} each</div>
                </div>
                <div className="cart-controls">
                  <label className="qty-label">
                    <span>Qty</span>
                    <select value={i.qty} onChange={(e) => onAdd(i.productId, parseInt(e.target.value, 10) - i.qty)}>
                      {Array.from({ length: 10 }).map((_, k) => (
                        <option key={k+1} value={k+1}>{k+1}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="cart-sub">${i.subtotal.toFixed(2)}</div>
                <button className="remove" onClick={() => onRemove(i.productId)} aria-label="Remove item">
                  <span className="remove-icon">×</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {items.length > 0 && (
        <div className="cart-total">
          <div className="cart-total-label">Total</div>
          <div className="cart-total-amount">${total.toFixed(2)}</div>
        </div>
      )}
    </div>
  );
}


