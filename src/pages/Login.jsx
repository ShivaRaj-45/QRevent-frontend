import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, Key, Mail, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const res = await login(email, password);
      if (res.success) {
        navigate('/dashboard');
      } else {
        setError(res.message || 'Login failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container flex justify-center items-center" style={{ minHeight: 'calc(100vh - 150px)' }}>
      <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '400px' }}>
        <div className="text-center mb-4">
          <div 
            className="flex justify-center items-center mx-auto mb-3"
            style={{ 
              width: '64px', height: '64px', 
              borderRadius: '50%', 
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(236, 72, 153, 0.2))',
              color: 'var(--primary-color)'
            }}
          >
            <LogIn size={32} />
          </div>
          <h2>Welcome Back</h2>
          <p className="text-secondary">Sign in to your account</p>
        </div>

        {error && (
          <div className="alert alert-error animate-fade-in">
            <AlertCircle size={20} />
            <span style={{ fontSize: '0.875rem' }}>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email</label>
            <div className="flex items-center relative">
              <span style={{ position: 'absolute', left: '1rem', color: 'var(--text-secondary)' }}>
                <Mail size={18} />
              </span>
              <input 
                id="email"
                type="email" 
                className="form-control" 
                style={{ paddingLeft: '2.5rem' }}
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group mb-4">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="flex items-center relative">
              <span style={{ position: 'absolute', left: '1rem', color: 'var(--text-secondary)' }}>
                <Key size={18} />
              </span>
              <input 
                id="password"
                type="password" 
                className="form-control" 
                style={{ paddingLeft: '2.5rem' }}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-block mb-4"
            disabled={loading}
          >
            {loading ? <div className="spinner" /> : (
              <>
                <span>Sign In</span>
                <LogIn size={18} />
              </>
            )}
          </button>

          <p className="text-center text-secondary" style={{ fontSize: '0.875rem' }}>
            Don't have an account? <Link to="/register" style={{ fontWeight: '500' }}>Register here</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
