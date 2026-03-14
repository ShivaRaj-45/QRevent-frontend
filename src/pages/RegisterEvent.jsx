import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import eventService from '../services/eventService';
import { CalendarPlus, MapPin, Users, Type, Image as ImageIcon, AlertCircle } from 'lucide-react';

const RegisterEvent = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    startTime: '',
    endTime: '',
    capacity: 100,
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    isPublic: true
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (new Date(formData.endTime) <= new Date(formData.startTime)) {
      setError('End time must be after start time');
      return;
    }

    setLoading(true);
    try {
      // Backend expects strict ISO format without ms/Z matching @JsonFormat
      // "2024-12-31T18:00:00"
      const payload = { ...formData };
      if (payload.startTime.length === 16) payload.startTime += ':00';
      if (payload.endTime.length === 16) payload.endTime += ':00';

      const res = await eventService.createEvent(payload);
      if (res.success) {
        navigate('/dashboard');
      } else {
        setError(res.message);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to create event');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: '800px' }}>
      <div className="flex items-center gap-3 mb-4">
        <div style={{ padding: '0.75rem', background: 'rgba(99, 102, 241, 0.2)', color: 'var(--primary-color)', borderRadius: 'var(--radius-md)' }}>
          <CalendarPlus size={28} />
        </div>
        <div>
          <h2 style={{ margin: 0 }}>Create New Event</h2>
          <p className="text-secondary">Host an event with automatic QR Check-In generation</p>
        </div>
      </div>

      <div className="card animate-fade-in">
        {error && (
          <div className="alert alert-error mb-4">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-4">
            <label className="form-label" htmlFor="title">Event Title</label>
            <div className="flex items-center relative">
              <span style={{ position: 'absolute', left: '1rem', color: 'var(--text-secondary)' }}><Type size={18} /></span>
              <input 
                id="title" name="title" type="text" className="form-control" style={{ paddingLeft: '2.5rem' }} 
                placeholder="Tech Conference 2026"
                value={formData.title} onChange={handleChange} required minLength="3" maxLength="200"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="startTime">Start Time</label>
              <input 
                id="startTime" name="startTime" type="datetime-local" className="form-control" 
                value={formData.startTime} onChange={handleChange} required
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="endTime">End Time</label>
              <input 
                id="endTime" name="endTime" type="datetime-local" className="form-control" 
                value={formData.endTime} onChange={handleChange} required
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="location">Location</label>
              <div className="flex items-center relative">
                <span style={{ position: 'absolute', left: '1rem', color: 'var(--text-secondary)' }}><MapPin size={18} /></span>
                <input 
                  id="location" name="location" type="text" className="form-control" style={{ paddingLeft: '2.5rem' }} 
                  placeholder="Main Hall, Convention Center"
                  value={formData.location} onChange={handleChange} required
                />
              </div>
            </div>
            
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="capacity">Total Capacity</label>
              <div className="flex items-center relative">
                <span style={{ position: 'absolute', left: '1rem', color: 'var(--text-secondary)' }}><Users size={18} /></span>
                <input 
                  id="capacity" name="capacity" type="number" className="form-control" style={{ paddingLeft: '2.5rem' }} 
                  min="1" max="100000"
                  value={formData.capacity} onChange={handleChange} required
                />
              </div>
            </div>
          </div>

          <div className="form-group mb-4">
            <label className="form-label" htmlFor="imageUrl">Cover Image URL (Optional)</label>
            <div className="flex items-center relative">
              <span style={{ position: 'absolute', left: '1rem', color: 'var(--text-secondary)' }}><ImageIcon size={18} /></span>
              <input 
                id="imageUrl" name="imageUrl" type="url" className="form-control" style={{ paddingLeft: '2.5rem' }} 
                placeholder="https://..."
                value={formData.imageUrl} onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group mb-4">
            <label className="form-label" htmlFor="description">Event Description</label>
            <textarea 
              id="description" name="description" className="form-control" rows="4"
              placeholder="Tell attendees what your event is about..."
              value={formData.description} onChange={handleChange}
            />
          </div>

          <div className="flex gap-4">
            <button type="button" onClick={() => navigate('/dashboard')} className="btn btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary flex-1" disabled={loading}>
              {loading ? <div className="spinner" /> : <span>Publish Event</span>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterEvent;
