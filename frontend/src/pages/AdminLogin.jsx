import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { EyeIcon, EyeOffIcon } from '../components/Icons';

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login, user } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Redirect if already logged in as admin
  useEffect(() => {
    if (user && user.role === 'admin') {
      navigate('/admin');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authAPI.adminLogin({ email, password });
      login(response.data.token, response.data.user);
      navigate('/admin');
    } catch (err) {
      console.error("Admin Login fail:", err);
      setError(err.response?.data?.error || 'Invalid admin credentials or unauthorized account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-3d-page admin-login-page" style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Atmospheric backdrop overlay */}
      <div className="login-3d-backdrop" aria-hidden="true" />

      {/* Main Centered Glassmorphic Admin Card */}
      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: '440px' }}>
        <div className="login-3d-card admin-login-card-glass">
          {/* Security Badge */}
          <div className="login-card-floating-badge" style={{
            background: 'linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)',
            boxShadow: '0 10px 30px rgba(6, 182, 212, 0.45)',
            fontSize: '26px'
          }}>
            🛡️
          </div>

          <div>
            <h1 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '6px', textAlign: 'center', color: '#FFFFFF' }}>
              ElectroStore Admin Portal
            </h1>
            <p style={{ color: '#94A3B8', fontSize: '13px', marginBottom: '22px', textAlign: 'center' }}>
              Control panel authentication required
            </p>
          </div>

            {error && (
              <div style={{
                backgroundColor: 'rgba(127, 29, 29, 0.85)',
                border: '1px solid #F87171',
                color: '#FEE2E2',
                padding: '12px 14px',
                borderRadius: '10px',
                fontSize: '13px',
                marginBottom: '18px',
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span>⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" style={{ fontSize: '13px', fontWeight: 600, color: '#93C5FD' }}>
                  Administrator Email
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="email"
                    className="form-control login-input-3d"
                    required
                    placeholder="admin@electrostore.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      paddingLeft: '38px',
                      backgroundColor: 'rgba(15, 23, 42, 0.7)',
                      borderColor: 'rgba(56, 189, 248, 0.35)',
                      color: '#FFFFFF'
                    }}
                  />
                  <span style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#94A3B8',
                    fontSize: '16px',
                    pointerEvents: 'none'
                  }}>
                    ✉️
                  </span>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ fontSize: '13px', fontWeight: 600, color: '#93C5FD' }}>
                  Security Password
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control login-input-3d"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                      paddingLeft: '38px',
                      paddingRight: '42px',
                      backgroundColor: 'rgba(15, 23, 42, 0.7)',
                      borderColor: 'rgba(56, 189, 248, 0.35)',
                      color: '#FFFFFF'
                    }}
                  />
                  <span style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#94A3B8',
                    fontSize: '15px',
                    pointerEvents: 'none'
                  }}>
                    🔒
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#94A3B8',
                      display: 'flex',
                      alignItems: 'center',
                      padding: '4px',
                      borderRadius: '6px',
                      transition: 'color 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#FFFFFF'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#94A3B8'}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                  </button>
                </div>
              </div>

              <div style={{ marginTop: '14px' }}>
                <button
                  type="submit"
                  className="login-btn-3d"
                  disabled={loading}
                  style={{
                    background: 'linear-gradient(135deg, #0284C7 0%, #2563EB 50%, #4F46E5 100%)',
                    boxShadow: '0 10px 25px -4px rgba(2, 132, 199, 0.5)'
                  }}
                >
                  {loading ? (
                    <>
                      <span style={{
                        display: 'inline-block',
                        width: '16px',
                        height: '16px',
                        border: '2px solid #FFFFFF',
                        borderTopColor: 'transparent',
                        borderRadius: '50%',
                        animation: 'spin 0.8s linear infinite'
                      }} />
                      <span>Authenticating secure session...</span>
                    </>
                  ) : (
                    <>
                      <span>Verify Identity & Log In</span>
                      <span>&rarr;</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            <div style={{ marginTop: '22px', textAlign: 'center', fontSize: '13px' }}>
              <Link to="/" style={{ color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#FFFFFF'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#94A3B8'}
              >
                &larr; Back to Public Shop
              </Link>
            </div>
          </div>
      </div>
    </div>
  );
};

export default AdminLogin;
