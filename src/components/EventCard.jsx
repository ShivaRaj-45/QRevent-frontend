import React from 'react';
import { Calendar, MapPin, Users, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const EventCard = ({ event, actionButton }) => {
  const isFull = event.capacity <= event.registrationCount;
  
  // Format dates securely
  const startDate = new Date(event.startTime);
  const formatter = new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric',
    hour: 'numeric', minute: '2-digit'
  });

  return (
    <div className="card flex" style={{ flexDirection: 'column' }}>
      <div 
        style={{
          height: '160px',
          background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url(${event.imageUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80'}) center/cover`,
          margin: '-1.5rem -1.5rem 1rem -1.5rem',
          position: 'relative',
          padding: '1rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}
      >
        <div className="flex justify-between items-center">
          <span className={`badge ${event.status === 'UPCOMING' ? 'badge-success' : 'badge-warning'}`}>
            {event.status}
          </span>
          {isFull && <span className="badge badge-error">FULL</span>}
        </div>
        
        <h3 style={{ margin: 0, textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
          {event.title}
        </h3>
      </div>
      
      <div className="flex items-center gap-2 mb-2 text-secondary" style={{ fontSize: '0.875rem' }}>
        <Calendar size={16} color="var(--primary-color)" />
        <span>{formatter.format(startDate)}</span>
      </div>
      
      <div className="flex items-center gap-2 mb-2 text-secondary" style={{ fontSize: '0.875rem' }}>
        <MapPin size={16} color="var(--secondary-color)" />
        <span>{event.location}</span>
      </div>
      
      <div className="flex items-center gap-2 mb-3 text-secondary" style={{ fontSize: '0.875rem' }}>
        <Users size={16} color="var(--success-color)" />
        <span>{event.registrationCount} / {event.capacity} registered</span>
      </div>
      
      <p style={{
        color: 'var(--text-secondary)',
        fontSize: '0.875rem',
        marginBottom: '1.5rem',
        flex: 1,
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      }}>
        {event.description}
      </p>
      
      <div className="flex gap-2" style={{ marginTop: 'auto' }}>
        {actionButton || (
          <Link to={`/events/${event.id}`} className="btn btn-secondary btn-block">
            <Info size={16} /> Details
          </Link>
        )}
      </div>
    </div>
  );
};

export default EventCard;
