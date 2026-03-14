import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, PlusCircle, Calendar, QrCode } from 'lucide-react';

const Navbar = () => {
  const { isAuthenticated, isOrganizer, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
      padding: '1rem',
      backgroundColor: 'var(--surface-color)',
      borderBottom: '1px solid var(--border-color)',
      boxShadow: 'var(--shadow-card)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <div className="container flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2" style={{ fontWeight: 'bold', fontSize: '1.25rem', color: 'var(--text-primary)' }}>
          <QrCode size={24} color="var(--primary-color)" />
          <span>QR Event</span>
        </Link>
        
        <div className="flex items-center gap-4">
          <Link to="/events" className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
            <Calendar size={18} />
            <span>Events</span>
          </Link>
          
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                <User size={18} />
                <span>Dashboard</span>
              </Link>
              
              {isOrganizer && (
                <Link to="/create-event" className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}>
                  <PlusCircle size={16} />
                  <span>Create Event</span>
                </Link>
              )}
              
              <div 
                style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-color)' }}
              />
              
              <button 
                onClick={handleLogout}
                className="btn btn-secondary flex items-center gap-2"
                style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}
              >
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary" style={{ padding: '0.4rem 1rem' }}>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '0.4rem 1rem' }}>
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
