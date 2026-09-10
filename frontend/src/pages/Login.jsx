import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { EyeIcon, EyeOffIcon, LogoIcon } from '../components/Icons';

const Login = () => {
  const navigate = useNavigate();
  const { login, user } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') navigate('/admin');
      else navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authAPI.login({ email, password });
      login(response.data.token, response.data.user);
      navigate('/');
    } catch (err) {
      console.error("Login failure:", err);
      setError(err.response?.data?.error || 'Invalid credentials or connection error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-3d-page" style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Atmospheric overlay tint on top of background image */}
      <div className="login-3d-backdrop" aria-hidden="true" />

      {/* Main Centered Glassmorphic Login Card */}
      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: '440px' }}>
        <div className="login-3d-card">
          {/* Holographic Logo Crest */}
          <div className="login-card-floating-badge">
            <Link to="/" title="Back to ElectroStore Home" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'inherit', textDecoration: 'none' }}>
              <LogoIcon size={30} />
            </Link>
          </div>

          <div>
            <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '6px', textAlign: 'center', color: 'var(--text-primary)' }}>
              Customer Log In
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '22px', textAlign: 'center' }}>
              Access your ElectroStore account to buy and track orders
            </p>
          </div>

            {error && (
              <div style={{
                backgroundColor: '#FEE2E2',
                color: '#B91C1C',
                padding: '12px 14px',
                borderRadius: '10px',
                fontSize: '13px',
                marginBottom: '18px',
                fontWeight: 500,
                border: '1px solid #FCA5A5',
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
                <label className="form-label" style={{ fontSize: '13px', fontWeight: 600 }}>
                  Email Address
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="email"
                    className="form-control login-input-3d"
                    required
                    placeholder="customer@electrostore.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ paddingLeft: '38px' }}
                  />
                  <span style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-secondary)',
                    fontSize: '16px',
                    pointerEvents: 'none'
                  }}>
                    ✉️
                  </span>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ fontSize: '13px', fontWeight: 600 }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control login-input-3d"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ paddingLeft: '38px', paddingRight: '42px' }}
                  />
                  <span style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-secondary)',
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
                      color: 'var(--text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      padding: '4px',
                      borderRadius: '6px',
                      transition: 'color 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                  </button>
                </div>
              </div>

              <div style={{ marginTop: '10px' }}>
                <button
                  type="submit"
                  className="login-btn-3d"
                  disabled={loading}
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
                      <span>Logging in...</span>
                    </>
                  ) : (
                    <>
                      <span>Log In</span>
                      <span>&rarr;</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            <div style={{ marginTop: '22px', textAlign: 'center', fontSize: '13px', color: 'var(--text-secondary)' }}>
              Don't have an account?{' '}
              <Link to="/register" style={{ color: 'var(--primary-accent)', fontWeight: 700, textDecoration: 'none' }}>
                Sign Up Now
              </Link>
            </div>

            <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid var(--border-color)', textAlign: 'center', fontSize: '12px' }}>
              Are you a store manager?{' '}
              <Link to="/admin/login" style={{ color: 'var(--secondary-accent)', fontWeight: 600, textDecoration: 'none' }}>
                Admin Portal &rarr;
              </Link>
            </div>
          </div>
      </div>
    </div>
  );
};

export default Login;
