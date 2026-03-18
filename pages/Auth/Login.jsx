import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const roleRedirects = {
  manufacturer: '/manufacturer/dashboard',
  transporter: '/transporter/dashboard',
  operations: '/operations/dashboard',
  admin: '/admin/users',
};

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('manufacturer');
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password, role);
    navigate(roleRedirects[role]);
  };

  const handleGoogleSignIn = () => {
    setShowGoogleModal(true);
  };

  const selectGoogleAccount = (accountEmail, accountName) => {
    googleLogin(accountEmail, accountName);
    setShowGoogleModal(false);
    navigate('/manufacturer/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome Back</h1>
        <p>Sign in to Logistics Aggregator ERP</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>
          <div className="form-group">
            <label>Login As</label>
            <select value={role} onChange={e => setRole(e.target.value)}>
              <option value="manufacturer">Manufacturer</option>
              <option value="transporter">Transporter</option>
              <option value="operations">Operations Team</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '8px' }}>
            Sign In
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '16px', marginBottom: 0 }}>
          Don't have an account? <Link to="/signup" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>Sign Up</Link>
        </p>

        {/* Divider */}
        <div className="auth-divider">
          <span>or</span>
        </div>

        {/* Google Sign-In Button */}
        <button
          type="button"
          className="btn-google"
          id="google-signin-btn"
          onClick={handleGoogleSignIn}
        >
          <svg width="20" height="20" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          Sign in with Gmail
        </button>
      </div>

      {/* Google Account Selection Modal */}
      {showGoogleModal && (
        <div className="modal-overlay" onClick={() => setShowGoogleModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ margin: 0 }}>Sign in with Google</h2>
              <button 
                onClick={() => setShowGoogleModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: '0 8px' }}
              >
                ✕
              </button>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginBottom: '20px' }}>
              Choose an account to continue to FLEET1
            </p>
            
            <div className="google-account-list">
              <div className="google-account-item" onClick={() => selectGoogleAccount('manufacturer@gmail.com', 'Rajesh Kumar')}>
                <div className="google-avatar" style={{ background: '#4285F4' }}>R</div>
                <div className="google-account-info">
                  <span className="google-account-name">Rajesh Kumar</span>
                  <span className="google-account-email">manufacturer@gmail.com</span>
                </div>
              </div>
              
              <div className="google-account-item" onClick={() => selectGoogleAccount('user@gmail.com', 'Test User')}>
                <div className="google-avatar" style={{ background: '#34A853' }}>T</div>
                <div className="google-account-info">
                  <span className="google-account-name">Test User</span>
                  <span className="google-account-email">user@gmail.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
