import React, { useState } from 'react';
import './Register.css';
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const Register = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '', role: 'user'
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert(t('errors.passwordMismatch'));
      return;
    }
    if (formData.password.length < 6) {
      alert(t('errors.passwordTooShort'));
      return;
    }
    if (formData.password.length > 8) {
      alert(t('errors.passwordTooLong'));
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert(t('success.registered'));
        setFormData({ name: '', email: '', password: '', confirmPassword: '', role: 'user' });
      } else {
        alert('❌ ' + (data.message || t('errors.registrationFailed')));
      }
    } catch (error) {
      alert(t('errors.serverError') + error.message);
    }
  };

  return (
    <div
      className="register-page"
      style={{ backgroundImage: "url('/register-bg.jpg')" }}
    >
      <div className="register-overlay">
        <form className="register-form" onSubmit={handleSubmit}>
          <h1>
            <FaUser style={{ marginRight: '8px' }} />
            {t('register.title')}
          </h1>

          <div className="input-group">
            <FaUser className="icon" />
            <input
              type="text"
              name="name"
              placeholder={t('register.namePlaceholder')}
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <FaEnvelope className="icon" />
            <input
              type="email"
              name="email"
              placeholder={t('register.emailPlaceholder')}
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label style={{ fontSize: '14px', marginBottom: '4px' }}>
              {t('register.selectRole')}
            </label>
            <div className="custom-select-wrapper">
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
                className="custom-select"
              >
                <option value="user">{t('register.user')}</option>
                <option value="admin">{t('register.admin')}</option>
              </select>
              <span className="select-arrow">▼</span>
            </div>
          </div>

          <div className="input-group password-group">
            <FaLock className="icon" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder={t('register.passwordPlaceholder')}
              value={formData.password}
              onChange={handleChange}
              required
            />
            <span className="toggle-icon" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>
          <div className="input-group password-group">
            <FaLock className="icon" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder={t('register.confirmPasswordPlaceholder')}
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
            <span className="toggle-icon" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
              {showConfirmPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <button type="submit" className="register-btn">
            {t('register.button')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
