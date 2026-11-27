import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAuth } from '../hooks/useAuth';
import { validateRegisterForm } from '../utils/validation';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  university: '',
  courseYear: '',
};

export function RegisterPage() {
  const { isAuthenticated, register, authSubmitting, checkExistingEmails } =
    useAuth();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (formError) setFormError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');
    setSuccessMessage('');

    const existingEmails = await checkExistingEmails();
    const validationErrors = validateRegisterForm(formData, existingEmails);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const created = await register(formData);
      setSuccessMessage(
        `Account created successfully for ${created.fullName}! You can now sign in with your email and password.`
      );
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      if (err?.fieldErrors) {
        setErrors(err.fieldErrors);
      }
      setFormError(err?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <section className="auth-page" aria-labelledby="register-heading">
      <div className="auth-card auth-card-wide">
        <div className="auth-header">
          <h1 id="register-heading">Student Registration</h1>
          <p>
            Create your student account to track internships and application
            deadlines.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {formError && (
            <div className="alert alert-error" role="alert">
              {formError}
            </div>
          )}

          {successMessage && (
            <div className="alert alert-success" role="status">
              <p style={{ margin: '0 0 0.5rem' }}>{successMessage}</p>
              <Link to="/login" style={{ fontWeight: 700 }}>
                Proceed to Login &rarr;
              </Link>
            </div>
          )}

          <div className="form-grid-2">
            <Input
              label="Full Name"
              name="fullName"
              placeholder="e.g. Priya Verma"
              value={formData.fullName}
              onChange={handleChange}
              error={errors.fullName}
              autoComplete="name"
              required
            />

            <Input
              label="Email Address"
              name="email"
              type="email"
              placeholder="you@abesec.com"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              autoComplete="email"
              required
            />
          </div>

          <div className="form-grid-2">
            <Input
              label="University / College"
              name="university"
              placeholder="e.g. ABES Engineering College"
              value={formData.university}
              onChange={handleChange}
              error={errors.university}
              required
            />

            <Input
              label="Course / Year"
              name="courseYear"
              placeholder="e.g. B.Tech CSE - 3rd Year"
              value={formData.courseYear}
              onChange={handleChange}
              error={errors.courseYear}
              required
            />
          </div>

          <div className="form-grid-2">
            <Input
              label="Password"
              name="password"
              type="password"
              placeholder="Minimum 8 characters"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              hint="Must be at least 8 characters"
              autoComplete="new-password"
              showPasswordToggle
              required
            />

            <Input
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              placeholder="Re-enter password"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              autoComplete="new-password"
              showPasswordToggle
              required
            />
          </div>

          <Button type="submit" loading={authSubmitting}>
            Create Student Account
          </Button>
        </form>

        <p className="auth-footer-link">
          Already have an account? <Link to="/login">Sign in here</Link>
        </p>
      </div>
    </section>
  );
}
