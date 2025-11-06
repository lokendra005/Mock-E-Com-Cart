import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext.jsx';
import { ThemeProvider, useTheme } from './context/ThemeContext.jsx';
import { productService } from './services/productService.js';
import { cartService } from './services/cartService.js';
import ProductCard from './components/ProductCard.jsx';
import Filters from './components/Filters.jsx';
import CategoryBar from './components/CategoryBar.jsx';
import ProductPage from './pages/Product.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import LoginPage from './pages/Login.jsx';
import SignupPage from './pages/Signup.jsx';
import CartPage from './pages/CartPage.jsx';

function Header() {
  const { cart } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const itemCount = (cart?.items || []).reduce((s, i) => s + i.qty, 0);
  return (
    <header className="header">
      <Link to={user ? '/shop' : '/'} className="logo">Vibe Commerce</Link>
      {user ? (
        <div className="search">
          <input placeholder="Search for products, brands and more" />
          <button>Search</button>
        </div>
      ) : <div style={{ flex: 1 }} />}
      <nav className="nav">
        {user ? (
          <button className="login-btn" onClick={logout}>Logout</button>
        ) : (
          <>
            <Link className="login-btn" to="/login">Login</Link>
            <Link className="login-btn" to="/signup">Sign up</Link>
          </>
        )}
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">{theme === 'dark' ? '🌙' : '☀️'}</button>
        {user ? <Link to="/cart" className="cart-link">Cart ({itemCount})</Link> : null}
      </nav>
    </header>
  );
}

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState({}); // { [id]: { selected: true, qty: number } }
  const { cart, setCart } = useCart();
  const [selectedCats, setSelectedCats] = useState([]);
  const [sort, setSort] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const categories = Array.from(new Set(products.map((p) => p.category).filter(Boolean)));
  const navigate = useNavigate();

  useEffect(() => {
    async function init() {
      try {
        const [prods, cartData] = await Promise.all([
          productService.getProducts(),
          cartService.getCart()
        ]);
        setProducts(prods);
        setCart(cartData);
      } catch (e) {
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [setCart]);

  const handleAdd = async (productId, qty = 1) => {
    try {
      await cartService.addToCart(productId, qty);
      const updated = await cartService.getCart();
      setCart(updated);
      navigate('/cart', { replace: false });
    } catch (e) {
      console.error('Add to cart error:', e);
      setError(`Could not add to cart: ${e.message || 'Unknown error'}`);
    }
  };

  const toggleSelect = (id) => {
    setSelected((prev) => {
      const cur = prev[id];
      if (cur?.selected) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: { selected: true, qty: 1 } };
    });
  };

  const changeQty = (id, qty) => {
    setSelected((prev) => ({ ...prev, [id]: { ...(prev[id] || { selected: true }), qty: Math.max(1, qty || 1) } }));
  };

  const addSelectedToCart = async () => {
    const entries = Object.entries(selected);
    if (entries.length === 0) return;
    try {
      await Promise.all(entries.map(([id, v]) => cartService.addToCart(id, v.qty || 1)));
      const updated = await cartService.getCart();
      setCart(updated);
      setSelected({});
      navigate('/cart', { replace: false });
    } catch (e) {
      console.error('Add selected to cart error:', e);
      setError(`Could not add selected items: ${e.message || 'Unknown error'}`);
    }
  };

  // Filter and sort products
  const filteredAndSorted = products
    .filter((p) => selectedCats.length === 0 || selectedCats.includes(p.category))
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'name-asc') return a.name.localeCompare(b.name);
      if (sort === 'name-desc') return b.name.localeCompare(a.name);
      return 0;
    });

  // Pagination calculations
  const totalPages = Math.ceil(filteredAndSorted.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = filteredAndSorted.slice(startIndex, endIndex);
  const showPagination = filteredAndSorted.length > itemsPerPage;

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCats, sort]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <CategoryBar categories={categories} active={selectedCats[0] || ''} onClick={(c) => setSelectedCats((prev) => prev[0] === c ? [] : [c])} />
      {error ? <div className="error">{error}</div> : null}
      <div className="layout">
        <Filters
          categories={categories}
          selectedCats={selectedCats}
          onToggleCat={(c) => setSelectedCats((prev) => prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c])}
          sort={sort}
          onSort={setSort}
        />
        <div className="content">
          <div className="toolbar">
            <div className="muted">
              Showing {startIndex + 1}-{Math.min(endIndex, filteredAndSorted.length)} of {filteredAndSorted.length} products
            </div>
            <button className="primary" disabled={Object.keys(selected).length === 0} onClick={addSelectedToCart}>Add Selected to Cart</button>
          </div>
          <main className="grid">
            {currentProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAdd={() => handleAdd(p.id, 1)}
                selectable
                selected={Boolean(selected[p.id]?.selected)}
                onToggle={() => toggleSelect(p.id)}
                qty={selected[p.id]?.qty || 1}
                onQtyChange={(q) => changeQty(p.id, q)}
                inCartQty={(cart?.items || []).find((i) => i.productId === p.id)?.qty || 0}
              />
            ))}
          </main>
          {showPagination && (
            <div className="pagination-wrapper">
              <div className="pagination">
                <button
                  className="pagination-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (currentPage > 1) {
                      handlePageChange(currentPage - 1);
                    }
                  }}
                  disabled={currentPage === 1}
                  aria-label="Previous page"
                  type="button"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>
                <div className="pagination-pages">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                    // Show first page, last page, current page, and pages around current
                    if (
                      page === 1 ||
                      page === totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1) ||
                      totalPages <= 7
                    ) {
                      return (
                        <button
                          key={page}
                          className={`pagination-page ${currentPage === page ? 'active' : ''}`}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handlePageChange(page);
                          }}
                          type="button"
                        >
                          {page}
                        </button>
                      );
                    } else if (page === currentPage - 2 || page === currentPage + 2) {
                      return <span key={page} className="pagination-ellipsis">...</span>;
                    }
                    return null;
                  })}
                </div>
                <button
                  className="pagination-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (currentPage < totalPages) {
                      handlePageChange(currentPage + 1);
                    }
                  }}
                  disabled={currentPage === totalPages}
                  aria-label="Next page"
                  type="button"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <Header />
            <Routes>
              <Route path="/" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/shop" element={<Protected><Home /></Protected>} />
              <Route path="/product/:id" element={<Protected><ProductPage /></Protected>} />
              <Route path="/cart" element={<Protected><CartPage /></Protected>} />
              <Route path="/login" element={<LoginPage />} />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

function Protected({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />;
  return children;
}


