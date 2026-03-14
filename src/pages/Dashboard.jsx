import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import eventService from '../services/eventService';
import EventCard from '../components/EventCard';
import QRCodeDisplay from '../components/QRCodeDisplay';
import { Link } from 'react-router-dom';
import { Ticket, CalendarDays, BarChart, CheckCircle2, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const { user, isOrganizer } = useAuth();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTicket, setSelectedTicket] = useState(null);

  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true);
      try {
        if (isOrganizer) {
          const res = await eventService.getMyEvents(0, 50);
          if (res.success) setData(res.data.content);
        } else {
          const res = await eventService.getMyRegistrations();
          if (res.success) setData(res.data);
        }
      } catch (err) {
        console.error("Dashboard load failed", err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, [isOrganizer]);

  const viewTicket = (reg) => {
    setSelectedTicket(reg);
    // Simple scroll to top or modal simulation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '3rem' }}>
      
      <div className="flex items-center gap-4 mb-4">
        <div style={{
          width: '60px', height: '60px', borderRadius: '50%',
          background: 'var(--surface-color)', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          border: '2px solid var(--primary-color)',
          fontSize: '1.5rem', fontWeight: 'bold'
        }}>
          {user.firstName[0]}{user.lastName[0]}
        </div>
        <div>
          <h2 style={{ margin: 0 }}>Hello, {user.firstName}!</h2>
          <p className="text-secondary flex items-center gap-2">
            <span className={`badge ${isOrganizer ? 'badge-info' : 'badge-success'}`}>
              {user.role}
            </span>
            {user.email}
          </p>
        </div>
      </div>

      {/* TICKET MODAL VIEW (Inline for simplicity) */}
      {selectedTicket && !isOrganizer && (
        <div className="card mb-4" style={{ 
          background: 'linear-gradient(135deg, var(--surface-color), #2d1b4e)',
          border: '1px solid var(--primary-color)'
        }}>
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3>Your Ticket: {selectedTicket.eventTitle}</h3>
              <p className="text-secondary">Registration ID: #{selectedTicket.id}</p>
            </div>
            <button className="btn btn-secondary" onClick={() => setSelectedTicket(null)}>Close</button>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <div className="text-center">
              <QRCodeDisplay qrCodeBase64={selectedTicket.qrCode} eventTitle={selectedTicket.eventTitle} qrToken={selectedTicket.qrToken} />
            </div>
            <div>
              {selectedTicket.checkedIn ? (
                <div className="alert alert-success mt-2">
                  <CheckCircle2 size={24} />
                  <div>
                    <strong>Checked In!</strong>
                    <div style={{ fontSize: '0.875rem' }}>{new Date(selectedTicket.checkedInAt).toLocaleString()}</div>
                  </div>
                </div>
              ) : (
                <div className="alert" style={{ background: 'rgba(234, 179, 8, 0.1)', color: 'var(--warning-color)', border: '1px solid rgba(234, 179, 8, 0.2)' }}>
                  <AlertCircle size={24} />
                  <div>
                    <strong>Pending Check-In</strong>
                    <div style={{ fontSize: '0.875rem' }}>Show your QR code at the entrance</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* DASHBOARD CONTENT */}
      <h3 className="flex items-center gap-2 mb-3">
        {isOrganizer ? <CalendarDays size={20} color="var(--primary-color)" /> : <Ticket size={20} color="var(--primary-color)" />}
        {isOrganizer ? 'My Organized Events' : 'My Registrations'}
      </h3>

      {loading ? (
        <div className="flex justify-center py-4 text-secondary"><div className="spinner" /></div>
      ) : data.length === 0 ? (
        <div className="card text-center py-4">
          <p className="text-secondary mb-3">
            {isOrganizer ? "You haven't created any events yet." : "You haven't registered for any events yet."}
          </p>
          <Link to={isOrganizer ? "/create-event" : "/events"} className="btn btn-primary">
            {isOrganizer ? "Create First Event" : "Browse Events"}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {// RENDER REGISTRATIONS (ATTENDEE)
          !isOrganizer && data.map(reg => (
            <div key={reg.id} className="card flex" style={{ flexDirection: 'column' }}>
              <div className="flex justify-between mb-2">
                <span className={`badge ${reg.checkedIn ? 'badge-success' : 'badge-warning'}`}>
                  {reg.checkedIn ? 'CHECKED IN' : 'PENDING'}
                </span>
                <span className="text-secondary" style={{ fontSize: '0.75rem' }}>
                  {new Date(reg.registeredAt).toLocaleDateString()}
                </span>
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{reg.eventTitle}</h3>
              <p className="text-secondary mb-3 flex-1">Registration Status: {reg.status}</p>
              
              <button 
                className="btn btn-primary btn-block"
                onClick={() => viewTicket(reg)}
              >
                <Ticket size={16} /> View Ticket & QR
              </button>
            </div>
          ))}

          {// RENDER EVENTS (ORGANIZER)
          isOrganizer && data.map(evt => (
            <EventCard 
              key={evt.id} 
              event={evt} 
              actionButton={
                <Link to={`/checkin/${evt.id}`} className="btn btn-primary btn-block">
                  <BarChart size={16} /> Manage Check-Ins
                </Link>
              }
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
