import React, { useState } from 'react';

export default function CheckoutModal({ open, onClose, onSubmit, cart }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit({ name, email });
    } finally {
      setIsSubmitting(false);
    }
  };

  const items = cart?.items || [];
  const total = cart?.total || 0;
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const tax = subtotal * 0.08; // 8% tax
  const shipping = subtotal > 50 ? 0 : 5.99; // Free shipping over $50
  const finalTotal = subtotal + tax + shipping;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
        <div className="checkout-header">
          <div className="checkout-header-content">
            <div className="checkout-icon">🛒</div>
            <div>
              <h2 className="checkout-title">Complete Your Order</h2>
              <p className="checkout-subtitle">Review your items and enter your details</p>
            </div>
          </div>
          <button className="checkout-close-btn" onClick={onClose} aria-label="Close">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="checkout-content">
          <div className="checkout-order-summary">
            <h3 className="checkout-section-title">Order Summary</h3>
            <div className="checkout-items-list">
              {items.map((item) => (
                <div key={item.productId} className="checkout-item">
                  <div className="checkout-item-image">
                    {item.image ? (
                      <img src={item.image} alt={item.name} />
                    ) : (
                      <div className="checkout-item-placeholder">{item.name.charAt(0)}</div>
                    )}
                  </div>
                  <div className="checkout-item-details">
                    <div className="checkout-item-name">{item.name}</div>
                    <div className="checkout-item-meta">
                      <span>Qty: {item.qty}</span>
                      <span className="checkout-item-price">${item.price.toFixed(2)} each</span>
                    </div>
                  </div>
                  <div className="checkout-item-total">${item.subtotal.toFixed(2)}</div>
                </div>
              ))}
            </div>

            <div className="checkout-breakdown">
              <div className="checkout-breakdown-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="checkout-breakdown-row">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="checkout-breakdown-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="free-shipping">FREE</span> : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="checkout-breakdown-row checkout-total-row">
                <span>Total</span>
                <span className="checkout-final-total">${finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="checkout-form-section">
            <h3 className="checkout-section-title">Shipping Information</h3>
            <form onSubmit={handleSubmit} className="checkout-form">
              <div className="checkout-form-group">
                <label className="checkout-label">
                  <span className="checkout-label-text">Full Name</span>
                  <input
                    type="text"
                    className="checkout-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    required
                    disabled={isSubmitting}
                  />
                </label>
              </div>
              <div className="checkout-form-group">
                <label className="checkout-label">
                  <span className="checkout-label-text">Email Address</span>
                  <input
                    type="email"
                    className="checkout-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    required
                    disabled={isSubmitting}
                  />
                </label>
              </div>
              <div className="checkout-actions">
                <button
                  type="button"
                  className="checkout-cancel-btn"
                  onClick={onClose}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="checkout-submit-btn"
                  disabled={isSubmitting || items.length === 0}
                >
                  {isSubmitting ? (
                    <>
                      <span className="checkout-spinner"></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 6L9 17l-5-5"></path>
                      </svg>
                      Place Order
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}


