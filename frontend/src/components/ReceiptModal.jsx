import React from 'react';

export default function ReceiptModal({ open, onClose, receipt }) {
  if (!open || !receipt) return null;

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="receipt-modal" onClick={(e) => e.stopPropagation()}>
        <div className="receipt-header">
          <div className="receipt-success-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="9 12 11 14 15 10"></polyline>
            </svg>
          </div>
          <h2 className="receipt-title">Order Confirmed!</h2>
          <p className="receipt-subtitle">Thank you for your purchase</p>
        </div>

        <div className="receipt-content">
          <div className="receipt-card">
            <div className="receipt-card-header">
              <div className="receipt-card-icon">📦</div>
              <div>
                <div className="receipt-label">Order ID</div>
                <div className="receipt-value receipt-id">{receipt.id}</div>
              </div>
            </div>
          </div>

          <div className="receipt-details">
            <div className="receipt-detail-row">
              <span className="receipt-detail-label">Customer Name</span>
              <span className="receipt-detail-value">{receipt.name}</span>
            </div>
            <div className="receipt-detail-row">
              <span className="receipt-detail-label">Email</span>
              <span className="receipt-detail-value">{receipt.email}</span>
            </div>
            <div className="receipt-detail-row">
              <span className="receipt-detail-label">Order Date</span>
              <span className="receipt-detail-value">{formatDate(receipt.timestamp)}</span>
            </div>
            <div className="receipt-detail-row receipt-total-row">
              <span className="receipt-detail-label">Total Amount</span>
              <span className="receipt-detail-value receipt-amount">${receipt.total.toFixed(2)}</span>
            </div>
          </div>

          {receipt.items && receipt.items.length > 0 && (
            <div className="receipt-items">
              <div className="receipt-items-title">Items Ordered</div>
              <div className="receipt-items-list">
                {receipt.items.map((item, index) => (
                  <div key={index} className="receipt-item">
                    <div className="receipt-item-info">
                      <span className="receipt-item-name">{item.name || `Product ${item.productId}`}</span>
                      <span className="receipt-item-qty">Qty: {item.qty}</span>
                    </div>
                    <span className="receipt-item-price">${item.subtotal.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="receipt-footer">
          <p className="receipt-message">
            A confirmation email has been sent to <strong>{receipt.email}</strong>
          </p>
          <button className="receipt-close-btn" onClick={onClose}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

