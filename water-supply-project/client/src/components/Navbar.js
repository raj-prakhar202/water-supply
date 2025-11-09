import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import { useTranslation } from 'react-i18next';

const Navbar = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <nav className="navbar-container">
      <div className="navbar-links">
        <Link className="nav-pill" to="/">{t('home')}</Link>
        <Link className="nav-pill" to="/login">{t('loginNav')}</Link>
        <Link className="nav-pill" to="/register">{t('registerNav')}</Link>
      </div>

      <div className="language-buttons">
        <button onClick={() => changeLanguage('en')}>English</button>
        <button onClick={() => changeLanguage('hi')}>हिन्दी</button>
      </div>
    </nav>
  );
};

export default Navbar;
