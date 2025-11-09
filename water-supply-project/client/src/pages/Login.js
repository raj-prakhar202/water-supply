import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";   // ✅ add this
import './Login.css';
import { FaEnvelope, FaLock, FaUserShield } from 'react-icons/fa';

const Login = () => {
  const { t } = useTranslation();   // ✅ hook

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: '',
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const logActivity = async (userId, action) => {
    try {
      await fetch("http://localhost:5000/api/activity/log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          action,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (error) {
      console.error("Failed to log activity:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password || !formData.role) {
      alert(t("fillAllFields"));   // ✅ translation
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert(t("loginSuccess"));   // ✅
        localStorage.setItem("userId", data.user._id);
        localStorage.setItem("role", data.role);
        localStorage.setItem("token", data.token);

        await logActivity(data.user._id, "User logged in");

        if (formData.role === 'admin') {
          window.location.href = '/admin-landing';
        } else {
          window.location.href = '/welcome';
        }
      } else {
        alert(`❌ ${data.message || t("loginFailed")}`);
      }
    } catch (error) {
      alert(t("serverError"));   // ✅
      console.error(error);
    }
  };

  return (
    <div
      className="login-container"
      style={{
        backgroundImage: `url("/login-bg.jpg")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        height: '100vh',
      }}
    >
      <form className="login-box" onSubmit={handleSubmit}>
        <h2><FaLock /> {t("loginTitle")}</h2>

        <div className="input-container">
          <FaEnvelope className="icon" />
          <input
            type="email"
            name="email"
            placeholder={t("emailAddress")}
            value={formData.email}
            onChange={handleChange}
            required
            autoComplete="email"
          />
        </div>

        <div className="input-container">
          <FaLock className="icon" />
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder={t("password")}
            value={formData.password}
            onChange={handleChange}
            required
            autoComplete="current-password"
          />
          <span
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setShowPassword(!showPassword)}
          >
            {showPassword ? '🙈' : '👁️'}
          </span>
        </div>

        <div className="input-container">
          <FaUserShield className="icon" />
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="">{t("selectRole")}</option>
            <option value="user">{t("roleUser")}</option>
            <option value="admin">{t("roleAdmin")}</option>
          </select>
        </div>

        <div className="forgot-password">
          <Link to="/forgot-password">{t("forgotPassword")}</Link>
        </div>

        <button className="login-button" type="submit">{t("loginTitle")}</button>
        <h2 className="login-note">{t("dontShare")}</h2>
      </form>
    </div>
  );
};

export default Login;
