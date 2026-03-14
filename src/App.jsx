import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <AppRoutes />
        
        <footer style={{
          textAlign: 'center',
          padding: '2rem',
          borderTop: '1px solid var(--border-color)',
          marginTop: 'auto',
          color: 'var(--text-secondary)',
          fontSize: '0.875rem'
        }}>
          <p>&copy; 2026 QR Event Check-In System. Hosted automatically via Spring Boot backend.</p>
        </footer>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
