import React from 'react';
import { Link } from 'react-router-dom';

// Helper function to get product image URL
function getProductImage(product) {
  if (product.image) {
    // If it's a full URL, use it directly
    if (product.image.startsWith('http')) {
      return product.image;
    }
    // If it's a relative path, try to use it
    return product.image;
  }
  // Fallback to placeholder based on product ID
  const seed = product.id.charCodeAt(0) + (product.id.charCodeAt(1) || 0);
  return `https://picsum.photos/seed/${seed}/400/400`;
}

export default function ProductCard({ product, onAdd, selectable = false, selected = false, onToggle, qty = 1, onQtyChange, inCartQty = 0 }) {
  const imageUrl = getProductImage(product);
  const [imgError, setImgError] = React.useState(false);
  const [currentImage, setCurrentImage] = React.useState(imageUrl);
  
  // Fallback to Picsum if image fails to load
  const handleImageError = () => {
    if (!imgError) {
      setImgError(true);
      const seed = product.id.charCodeAt(0) + (product.id.charCodeAt(1) || 0);
      setCurrentImage(`https://picsum.photos/seed/${seed}/400/400`);
    }
  };
  
  return (
    <div className={`card${selected ? ' selected' : ''}`}>
      {inCartQty > 0 ? <div className="cart-badge">In cart: {inCartQty}</div> : null}
      <Link className="img-wrapper" aria-hidden to={`/product/${product.id}`}>
        <img 
          src={currentImage} 
          alt={product.name} 
          className="product-image" 
          loading="lazy"
          onError={handleImageError}
        />
        <div className="img-overlay">
          <span className="view-details">View Details</span>
        </div>
      </Link>
      <div className="card-body">
        <div className="row">
          <Link to={`/product/${product.id}`} className="title">{product.name}</Link>
          {selectable ? (
            <label className="select">
              <input type="checkbox" checked={selected} onChange={onToggle} />
              <span>Select</span>
            </label>
          ) : null}
        </div>
        <div className="price">${product.price.toFixed(2)}</div>
        {selectable && selected ? (
          <div className="select-row">
            <label className="qty-label">
              <span>Qty</span>
              <input type="number" min="1" value={qty} onChange={(e) => onQtyChange?.(parseInt(e.target.value || '1', 10))} />
            </label>
          </div>
        ) : (
          <button className="add-btn" onClick={onAdd}>Add to Cart</button>
        )}
      </div>
    </div>
  );
}


