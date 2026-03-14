import React from 'react';

const QRCodeDisplay = ({ qrCodeBase64, eventTitle, qrToken }) => {
  if (!qrCodeBase64) return null;

  return (
    <div 
      style={{
        background: 'white',
        padding: '1rem',
        borderRadius: 'var(--radius-md)',
        display: 'inline-block',
        boxShadow: 'var(--shadow-glow)',
        maxWidth: '100%',
        margin: '1rem auto'
      }}
    >
      <img 
        src={qrCodeBase64} 
        alt={`QR Code for ${eventTitle}`} 
        style={{ width: '250px', height: '250px', display: 'block' }}
      />
      <p 
        style={{ 
          color: '#1e293b', 
          textAlign: 'center', 
          marginTop: '0.5rem',
          fontSize: '0.875rem',
          fontWeight: '500'
        }}
      >
        Present this at the door
      </p>
      
      {qrToken && (
        <div style={{ marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginBottom: '0.25rem' }}>Manual Entry Token:</p>
          <code style={{ 
            background: 'var(--bg-color)', 
            padding: '0.5rem', 
            borderRadius: '4px', 
            fontSize: '0.875rem',
            color: 'var(--primary-color)',
            userSelect: 'all',
            display: 'block',
            wordBreak: 'break-all'
          }}>
            {qrToken}
          </code>
        </div>
      )}
    </div>
  );
};

export default QRCodeDisplay;
