import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './UserLogin.css';

const UserLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert('⚠ Please fill in both fields.');
      return;
    }

    const payload = {
      email,
      password,
      role: "user", // ✅ Required by backend
    };

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("🔄 Server response:", data);

      if (res.ok && data.role === "user") {
        alert("✅ User login successful!");
        localStorage.setItem("userToken", data.token);
        navigate("/user/dashboard");
      } else {
        alert(data.message || "❌ Unauthorized: You are not a user.");
      }
    } catch (err) {
      alert("❌ Login failed: " + err.message);
    }
  };

  return (
    <div className="user-login-container">
      <div className="user-login-box">
        <h2>👤 User Login</h2>
        <form onSubmit={handleSubmit} className="user-login-form">
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password:</label>
          <input
            id="password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default UserLogin;
