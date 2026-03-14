import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import eventService from '../services/eventService';
import { ScanLine, CheckSquare, XCircle, ChevronLeft, Activity } from 'lucide-react';

const CheckIn = () => {
  const { eventId } = useParams();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tokenInput, setTokenInput] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [scanning, setScanning] = useState(false);

  const loadStats = async () => {
    try {
      const res = await eventService.getEventStats(eventId);
      if (res.success) setStats(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, [eventId]);

  const handleManualScan = async (e) => {
    e.preventDefault();
    if (!tokenInput.trim()) return;

    setScanning(true);
    setScanResult(null);
    try {
      // 1. Verify
      const verifyRes = await eventService.verifyQR(tokenInput);
      
      if (!verifyRes.success) {
        setScanResult(verifyRes);
        return;
      }

      // 2. Process
      const processRes = await eventService.processCheckIn(tokenInput);
      setScanResult(processRes);
      
      // Update stats if successful
      if (processRes.success) {
        loadStats();
        setTokenInput(''); // Clear on success
      }
    } catch (err) {
      setScanResult({
        success: false,
        message: err.response?.data?.message || 'Server error processing check-in'
      });
    } finally {
      setScanning(false);
    }
  };

  if (loading) return <div className="flex justify-center py-5"><div className="spinner" /></div>;

  return (
    <div className="container py-4" style={{ maxWidth: '800px' }}>
      <Link to="/dashboard" className="btn btn-secondary mb-4 flex items-center gap-1" style={{ padding: '0.4rem 0.8rem', display: 'inline-flex' }}>
        <ChevronLeft size={16} /> Back to Dashboard
      </Link>

      <div className="card mb-4" style={{ background: 'linear-gradient(135deg, var(--surface-color), rgba(99, 102, 241, 0.1))' }}>
        <h3>{stats?.eventTitle} - Live Control Panel</h3>
        
        <div className="grid sm:grid-cols-3 gap-4 mt-4">
          <div className="card" style={{ padding: '1rem', background: 'rgba(15, 23, 42, 0.5)', border: 'none' }}>
            <div className="text-secondary mb-1">Total Registrations</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats?.totalRegistrations}</div>
          </div>
          <div className="card" style={{ padding: '1rem', background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.2)' }}>
            <div style={{ color: 'var(--success-color)' }} className="mb-1">Checked In</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--success-color)' }}>{stats?.totalCheckedIn}</div>
          </div>
          <div className="card" style={{ padding: '1rem', background: 'rgba(234, 179, 8, 0.1)', border: '1px solid rgba(234, 179, 8, 0.2)' }}>
            <div style={{ color: 'var(--warning-color)' }} className="mb-1">Pending</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--warning-color)' }}>{stats?.pendingCheckIn}</div>
          </div>
        </div>
        
        <div className="mt-4">
          <div className="flex justify-between text-secondary mb-1" style={{ fontSize: '0.875rem' }}>
            <span>Check-in Progress</span>
            <span>{stats?.checkInRate}%</span>
          </div>
          <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ height: '100%', background: 'var(--success-color)', width: `${stats?.checkInRate || 0}%`, transition: 'width 0.5s ease' }} />
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {/* Scanner Simulation Card */}
        <div className="card text-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
            <Activity className="animate-pulse" size={60} color="var(--primary-color)" />
          </div>
          <h3>Hardware Scanner</h3>
          <p className="text-secondary">Scan QR Codes directly using a connected USB barcode scanner.</p>
        </div>

        {/* Manual Fallback Entry */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <ScanLine size={20} color="var(--primary-color)" />
            <h3 style={{ margin: 0 }}>Manual Entry</h3>
          </div>
          <p className="text-secondary mb-3" style={{ fontSize: '0.875rem' }}>
            Enter the token from the QR code manually if scanning fails.
          </p>

          <form onSubmit={handleManualScan}>
            <div className="form-group mb-3">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Enter 32-character token..."
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                autoFocus
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-block" disabled={scanning}>
              {scanning ? <div className="spinner" /> : 'Process Check-In'}
            </button>
          </form>

          {/* Scan Results Feedback */}
          {scanResult && (
            <div className={`mt-3 alert ${scanResult.success ? 'alert-success' : 'alert-error'} animate-fade-in`} style={{ marginBottom: 0 }}>
              {scanResult.success ? <CheckSquare size={24} /> : <XCircle size={24} />}
              <div>
                <strong style={{ display: 'block' }}>
                  {scanResult.success ? 'Access Granted' : 'Access Denied'}
                </strong>
                <span style={{ fontSize: '0.875rem' }}>{scanResult.message}</span>
                {scanResult.attendeeName && (
                  <div style={{ fontSize: '0.75rem', marginTop: '0.25rem', opacity: 0.8 }}>
                    Attendee: {scanResult.attendeeName}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckIn;
