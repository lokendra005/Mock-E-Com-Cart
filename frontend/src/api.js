const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

export async function fetchProducts() {
  const res = await fetch(`${API_BASE}/api/products`, { credentials: 'include' });
  if (!res.ok) throw new Error('Failed products');
  return res.json();
}

export async function fetchCart() {
  const res = await fetch(`${API_BASE}/api/cart`, { credentials: 'include' });
  if (!res.ok) throw new Error('Failed cart');
  return res.json();
}

export async function addToCart(productId, qty) {
  const res = await fetch(`${API_BASE}/api/cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ productId, qty })
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(errorData.error || `Failed to add to cart: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function removeFromCart(id) {
  const res = await fetch(`${API_BASE}/api/cart/${id}`, { method: 'DELETE', credentials: 'include' });
  if (!res.ok) throw new Error('Failed remove');
  return res.json();
}

export async function checkout(payload) {
  const res = await fetch(`${API_BASE}/api/checkout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed checkout');
  return res.json();
}


