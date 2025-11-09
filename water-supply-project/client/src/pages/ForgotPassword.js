import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    email: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      return alert(t("passwordsMismatch"));
    }

    if (formData.newPassword.length < 6 || formData.newPassword.length > 8) {
      return alert(t("passwordLengthError"));
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          newPassword: formData.newPassword,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(data.message);
        setFormData({ email: "", newPassword: "", confirmPassword: "" });
      } else {
        alert(t("resetFailed") + " " + (data.message || ""));
      }
    } catch (error) {
      alert(t("serverError"));
    }
  };

  return (
    <div
      className="forgot-container"
      style={{
        backgroundImage: 'url("/forgot-bg.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form className="forgot-box" onSubmit={handleSubmit}>
        <h2>🔑 {t("forgotPassword")}</h2>

        <input
          type="email"
          name="email"
          placeholder={t("emailPlaceholder")}
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="newPassword"
          placeholder={t("newPasswordPlaceholder")}
          value={formData.newPassword}
          onChange={handleChange}
          minLength={6}
          maxLength={8}
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder={t("confirmPasswordPlaceholder")}
          value={formData.confirmPassword}
          onChange={handleChange}
          minLength={6}
          maxLength={8}
          required
        />

        <button type="submit">{t("updatePassword")}</button>
      </form>
    </div>
  );
};

export default ForgotPassword;
