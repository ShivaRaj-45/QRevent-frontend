import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, User, Mail, Key, ShieldCheck, AlertCircle } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'USER'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setLoading(true);
    
    try {
      const res = await register(formData);
      if (res.success) {
        navigate('/dashboard');
      } else {
        setError(res.message || 'Registration failed');
      }
    } catch (err) {
      const serverErr = err.response?.data?.message || err.response?.data?.data ? Object.values(err.response.data.data)[0] : 'Registration failed';
      setError(typeof serverErr === 'string' ? serverErr : 'Invalid data provided');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container flex justify-center items-center py-4" style={{ minHeight: 'calc(100vh - 100px)' }}>
      <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '450px' }}>
        <div className="text-center mb-4">
          <div 
            className="flex justify-center items-center mx-auto mb-3"
            style={{ 
              width: '64px', height: '64px', 
              borderRadius: '50%', 
              background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(99, 102, 241, 0.2))',
              color: 'var(--success-color)'
            }}
          >
            <UserPlus size={32} />
          </div>
          <h2>Create Account</h2>
          <p className="text-secondary">Join QREvent check-in system</p>
        </div>

        {error && (
          <div className="alert alert-error animate-fade-in">
            <AlertCircle size={20} />
            <span style={{ fontSize: '0.875rem' }}>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="firstName">First Name</label>
              <div className="flex items-center relative">
                <span style={{ position: 'absolute', left: '1rem', color: 'var(--text-secondary)' }}><User size={18} /></span>
                <input 
                  id="firstName" name="firstName" type="text" className="form-control" style={{ paddingLeft: '2.5rem' }} placeholder="John"
                  value={formData.firstName} onChange={handleChange} required
                />
              </div>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="lastName">Last Name</label>
              <div className="flex items-center relative">
                <span style={{ position: 'absolute', left: '1rem', color: 'var(--text-secondary)' }}><User size={18} /></span>
                <input 
                  id="lastName" name="lastName" type="text" className="form-control" style={{ paddingLeft: '2.5rem' }} placeholder="Doe"
                  value={formData.lastName} onChange={handleChange} required
                />
              </div>
            </div>
          </div>

          <div className="form-group mb-4">
            <label className="form-label" htmlFor="email">Email Address</label>
            <div className="flex items-center relative">
              <span style={{ position: 'absolute', left: '1rem', color: 'var(--text-secondary)' }}><Mail size={18} /></span>
              <input 
                id="email" name="email" type="email" className="form-control" style={{ paddingLeft: '2.5rem' }} placeholder="name@example.com"
                value={formData.email} onChange={handleChange} required
              />
            </div>
          </div>

          <div className="form-group mb-4">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="flex items-center relative">
              <span style={{ position: 'absolute', left: '1rem', color: 'var(--text-secondary)' }}><Key size={18} /></span>
              <input 
                id="password" name="password" type="password" className="form-control" style={{ paddingLeft: '2.5rem' }} placeholder="Minimum 8 characters"
                value={formData.password} onChange={handleChange} required minLength="8"
              />
            </div>
          </div>

          <div className="form-group mb-4">
            <label className="form-label">Account Type</label>
            <div className="grid sm:grid-cols-2 gap-4">
              <label 
                style={{ 
                  display: 'flex', alignItems: 'center', gap: '0.5rem', 
                  padding: '0.75rem', borderRadius: 'var(--radius-md)', 
                  border: `1px solid ${formData.role === 'USER' ? 'var(--primary-color)' : 'var(--border-color)'}`,
                  background: formData.role === 'USER' ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                  cursor: 'pointer', transition: 'all 0.2s'
                }}
              >
                <input type="radio" name="role" value="USER" checked={formData.role === 'USER'} onChange={handleChange} style={{ accentColor: 'var(--primary-color)' }} />
                <span>Attendee</span>
              </label>
              
              <label 
                style={{ 
                  display: 'flex', alignItems: 'center', gap: '0.5rem', 
                  padding: '0.75rem', borderRadius: 'var(--radius-md)', 
                  border: `1px solid ${formData.role === 'ORGANIZER' ? 'var(--secondary-color)' : 'var(--border-color)'}`,
                  background: formData.role === 'ORGANIZER' ? 'rgba(236, 72, 153, 0.1)' : 'transparent',
                  cursor: 'pointer', transition: 'all 0.2s'
                }}
              >
                <input type="radio" name="role" value="ORGANIZER" checked={formData.role === 'ORGANIZER'} onChange={handleChange} style={{ accentColor: 'var(--secondary-color)' }} />
                <span className="flex items-center gap-1"><ShieldCheck size={16} /> Organizer</span>
              </label>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block mb-4" disabled={loading}>
            {loading ? <div className="spinner" /> : <span>Create Account</span>}
          </button>

          <p className="text-center text-secondary" style={{ fontSize: '0.875rem' }}>
            Already have an account? <Link to="/login" style={{ fontWeight: '500' }}>Sign in here</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
