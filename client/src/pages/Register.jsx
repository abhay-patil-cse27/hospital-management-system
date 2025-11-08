import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Hospital, Mail, Lock, User, AlertCircle, Eye, EyeOff, Shield } from 'lucide-react';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await register(username, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden" style={{ background: `linear-gradient(135deg, #E6F9F4 0%, #F8FAFC 50%, #E6F4F9 100%)` }}>
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full opacity-30 blur-3xl" style={{ background: 'var(--color-accent-light)' }}></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full opacity-30 blur-3xl" style={{ background: 'var(--color-primary-light)' }}></div>
        <div className="absolute top-1/3 left-1/3 w-64 h-64 rounded-full opacity-20 blur-3xl" style={{ background: 'var(--color-accent-light)' }}></div>
      </div>
      
      <div className="w-full max-w-md animate-fadeIn relative z-10">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl shadow-lg mb-4" style={{ backgroundColor: 'var(--color-accent)' }}>
            <Hospital className="text-white" size={32} strokeWidth={2} />
          </div>
          <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
            Create Account
          </h1>
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>Join Hospital Management System</p>
        </div>

        {/* Register Card */}
        <div className="rounded-xl shadow-lg p-8 border" style={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
          {/* Error Alert */}
          {error && (
            <div 
              className="mb-6 p-4 border rounded-lg flex items-start gap-3 animate-slideUp"
              style={{ backgroundColor: 'var(--color-danger-light)', borderColor: 'var(--color-danger)' }}
              role="alert"
              aria-live="polite"
            >
              <AlertCircle size={20} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--color-danger)' }} />
              <span className="text-sm font-medium" style={{ color: 'var(--color-danger)' }}>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Username Input */}
            <div>
              <label 
                htmlFor="username" 
                className="block text-sm font-semibold mb-2"
                style={{ color: 'var(--color-text)' }}
              >
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                  <User size={18} style={{ color: 'var(--color-text-muted)' }} />
                </div>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-white border-2 rounded-lg font-medium relative"
                  style={{ 
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    zIndex: 1
                  }}
                  placeholder="johndoe"
                  required
                  aria-required="true"
                  autoComplete="username"
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--color-accent)';
                    e.target.style.boxShadow = '0 0 0 4px rgba(0, 166, 126, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--color-border)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label 
                htmlFor="email" 
                className="block text-sm font-semibold mb-2"
                style={{ color: 'var(--color-text)' }}
              >
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                  <Mail size={18} style={{ color: 'var(--color-text-muted)' }} />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-white border-2 rounded-lg font-medium relative"
                  style={{ 
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    zIndex: 1
                  }}
                  placeholder="you@hospital.com"
                  required
                  aria-required="true"
                  autoComplete="email"
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--color-accent)';
                    e.target.style.boxShadow = '0 0 0 4px rgba(0, 166, 126, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--color-border)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label 
                htmlFor="password" 
                className="block text-sm font-semibold mb-2"
                style={{ color: 'var(--color-text)' }}
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                  <Lock size={18} style={{ color: 'var(--color-text-muted)' }} />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-12 py-3 bg-white border-2 rounded-lg font-medium relative"
                  style={{ 
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    zIndex: 1
                  }}
                  placeholder="••••••••"
                  required
                  aria-required="true"
                  autoComplete="new-password"
                  minLength={6}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--color-accent)';
                    e.target.style.boxShadow = '0 0 0 4px rgba(0, 166, 126, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--color-border)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center z-10"
                  style={{ color: 'var(--color-text-muted)' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <p className="mt-2 text-xs flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
                <Shield size={12} />
                Minimum 6 characters required
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 text-white font-semibold rounded-lg shadow-md flex items-center justify-center gap-2"
              style={{ 
                backgroundColor: 'var(--color-accent)',
                opacity: loading ? 0.5 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
              onMouseEnter={(e) => !loading && (e.currentTarget.style.backgroundColor = 'var(--color-accent-hover)')}
              onMouseLeave={(e) => !loading && (e.currentTarget.style.backgroundColor = 'var(--color-accent)')}
              aria-busy={loading}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Creating account...</span>
                </>
              ) : (
                <span>Create Account</span>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t" style={{ borderColor: 'var(--color-border)' }}></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 font-medium" style={{ backgroundColor: 'var(--color-card)', color: 'var(--color-text-muted)' }}>Already have an account?</span>
            </div>
          </div>

          {/* Login Link */}
          <Link
            to="/login"
            className="block w-full text-center px-6 py-3 bg-white border-2 rounded-lg font-semibold"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
          >
            Sign In
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            Encrypted with bcrypt • Secure JWT tokens
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
