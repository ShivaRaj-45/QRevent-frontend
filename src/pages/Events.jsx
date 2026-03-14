import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import eventService from '../services/eventService';
import EventCard from '../components/EventCard';
import { Search, Compass } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [registeringMap, setRegisteringMap] = useState({});
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await eventService.getUpcomingEvents(0, 20);
      if (res.success) {
        setEvents(res.data.content);
      }
    } catch (err) {
      console.error("Failed to load events", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return fetchEvents();

    setLoading(true);
    try {
      const res = await eventService.searchEvents(searchQuery, 0, 20);
      if (res.success) {
        setEvents(res.data.content);
      }
    } catch (err) {
      console.error("Search failed", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (eventId) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setRegisteringMap({ ...registeringMap, [eventId]: true });
    try {
      await eventService.registerForEvent(eventId);
      navigate('/dashboard'); // Go to dashboard to see ticket
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    } finally {
      setRegisteringMap({ ...registeringMap, [eventId]: false });
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div className="container animate-fade-in">
      {/* Hero Section */}
      <div 
        className="card mb-4 text-center"
        style={{
          background: 'linear-gradient(45deg, var(--surface-color), #2d1b4e)',
          padding: '4rem 2rem'
        }}
      >
        <div style={{
            display: 'inline-flex', justifyContent: 'center', alignItems: 'center',
            background: 'rgba(99, 102, 241, 0.2)', color: 'var(--primary-color)',
            padding: '1rem', borderRadius: '50%', marginBottom: '1.5rem'
        }}>
          <Compass size={40} />
        </div>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
          Discover Elite Events
        </h1>
        <p className="text-secondary" style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
          Seamless QR-based check-in technology. Never wait in line again.
        </p>

        <form onSubmit={handleSearch} style={{ maxWidth: '500px', margin: '0 auto' }}>
          <div className="flex relative">
            <span style={{ position: 'absolute', left: '1.2rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}>
              <Search size={20} />
            </span>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search events, locations..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ paddingLeft: '3rem', borderRadius: '99px 0 0 99px', borderRight: 'none' }}
            />
            <button type="submit" className="btn btn-primary" style={{ borderRadius: '0 99px 99px 0', padding: '0 2rem' }}>
              Search
            </button>
          </div>
        </form>
      </div>

      {/* Events List */}
      <h2 className="mb-3 flex items-center gap-2">
        <span style={{ width: '4px', height: '24px', background: 'var(--secondary-color)', borderRadius: '4px' }} />
        Upcoming Events
      </h2>

      {loading ? (
        <div className="flex justify-center py-4 text-secondary"><div className="spinner" /></div>
      ) : events.length === 0 ? (
        <div className="card text-center py-4">
          <p className="text-secondary">No events found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {events.map(event => {
            const isFull = event.capacity <= event.registrationCount;
            return (
              <EventCard 
                key={event.id} 
                event={event} 
                actionButton={
                  <button 
                    onClick={() => handleRegister(event.id)}
                    className="btn btn-primary btn-block"
                    disabled={isFull || registeringMap[event.id]}
                    style={{ background: isFull ? 'var(--border-color)' : '' }}
                  >
                    {registeringMap[event.id] ? <div className="spinner" /> : (isFull ? 'Sold Out' : (isAuthenticated ? 'Register Now' : 'Login to Register'))}
                  </button>
                }
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Events;
