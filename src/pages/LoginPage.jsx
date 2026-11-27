import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAuth } from '../hooks/useAuth';
import { validateLoginForm } from '../utils/validation';

export function LoginPage() {
  const { isAuthenticated, login, authSubmitting } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const fromPath = location.state?.from?.pathname || '/dashboard';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (authError) setAuthError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setAuthError('');

    const validationErrors = validateLoginForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await login(formData);
      navigate(fromPath, { replace: true });
    } catch (err) {
      setAuthError(err?.message || 'Unable to sign in. Please try again.');
    }
  };

  const fillDemoCredentials = (email, password) => {
    setFormData({ email, password });
    setErrors({});
    setAuthError('');
  };

  return (
    <section className="auth-page" aria-labelledby="login-heading">
      <div className="auth-card">
        <div className="auth-header">
          <h1 id="login-heading">Sign In</h1>
          <p>
            Access your ABESEC Ghaziabad internship dashboard and deadlines.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {authError && (
            <div className="alert alert-error" role="alert">
              {authError}
            </div>
          )}

          <Input
            label="Email Address"
            name="email"
            type="email"
            placeholder="student@abesec.com"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            autoComplete="email"
            required
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            autoComplete="current-password"
            showPasswordToggle
            required
          />

          <Button type="submit" loading={authSubmitting}>
            Sign In
          </Button>
        </form>

        <div className="demo-box">
          <div>
            <strong>Demo Accounts (Seeded):</strong>
          </div>
          <div>Student: student@abesec.com / Student@123</div>
          <div>Admin: admin@abesec.com / Admin@123</div>
          <div className="demo-actions">
            <Button
              variant="secondary"
              size="sm"
              onClick={() =>
                fillDemoCredentials('student@abesec.com', 'Student@123')
              }
            >
              Fill Student
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() =>
                fillDemoCredentials('admin@abesec.com', 'Admin@123')
              }
            >
              Fill Admin
            </Button>
          </div>
        </div>

        <p className="auth-footer-link">
          New student? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </section>
  );
}
