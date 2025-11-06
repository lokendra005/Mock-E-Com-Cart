import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await login(email, password, remember);
      if (result && result.user) {
        navigate('/shop');
      } else {
        setError('Login failed. Please try again.');
      }
    } catch (e) {
      console.error('Login error:', e);
      setError(e.message || 'Login failed. Please check your credentials.');
    } finally { 
      setLoading(false); 
    }
  };

  return (
    <div className="container">
      <div className="auth-card">
        <h2>Login</h2>
        {error ? <div className="error">{error}</div> : null}
        <form className="form" onSubmit={onSubmit}>
          <label>
            <span>Email</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            <span>Password</span>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          <label className="select">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
            <span>Remember me</span>
          </label>
          <button className="primary" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
        </form>
        <div className="muted">Don't have an account? <Link to="/signup">Sign up</Link></div>
      </div>
    </div>
  );
}


