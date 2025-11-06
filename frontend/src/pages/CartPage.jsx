import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import Cart from '../components/Cart.jsx';
import CheckoutModal from '../components/CheckoutModal.jsx';
import ReceiptModal from '../components/ReceiptModal.jsx';
import { cartService } from '../services/cartService.js';
import { orderService } from '../services/orderService.js';

export default function CartPage() {
  const { cart, setCart } = useCart();
  const [open, setOpen] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [showReceipt, setShowReceipt] = useState(false);
  const [error, setError] = useState('');
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const justAdded = params.get('added');
  const buy = params.get('buy');

  const handleAdd = async (productId, qty) => {
    try {
      await cartService.addToCart(productId, qty);
      const updated = await cartService.getCart();
      setCart(updated);
    } catch (e) { setError('Could not update cart'); }
  };

  const handleRemove = async (productId) => {
    try {
      await cartService.removeFromCart(productId);
      const updated = await cartService.getCart();
      setCart(updated);
    } catch (e) { setError('Could not remove item'); }
  };

  const handleCheckout = async (form) => {
    try {
      const payloadItems = (cart?.items || []).map((i) => ({ productId: i.productId, qty: i.qty }));
      const { receipt: receiptData } = await orderService.checkout(payloadItems, form.name, form.email);
      setOpen(false);
      setReceipt(receiptData);
      setShowReceipt(true);
      const updated = await cartService.getCart();
      setCart(updated);
    } catch (e) { 
      setError('Checkout failed'); 
    }
  };

  return (
    <div className="container">
      {justAdded ? <div className="banner">Added to your cart.</div> : null}
      {error ? <div className="error">{error}</div> : null}
      <Cart cart={cart} onAdd={handleAdd} onRemove={handleRemove} />
      <div style={{ marginTop: 12, textAlign: 'right' }}>
        <button className="checkout-btn" onClick={() => setOpen(true)}>Place Order</button>
      </div>
      <CheckoutModal open={open || Boolean(buy)} onClose={() => setOpen(false)} onSubmit={handleCheckout} cart={cart} />
      <ReceiptModal open={showReceipt} onClose={() => setShowReceipt(false)} receipt={receipt} />
    </div>
  );
}


