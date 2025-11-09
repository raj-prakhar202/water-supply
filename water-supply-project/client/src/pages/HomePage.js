import React, { useState } from 'react';
import './HomePage.css';
import AccordionItem from '../components/AccordionItem';
import AboutCard from '../components/AboutCard';
import { useTranslation } from 'react-i18next';

const HomePage = () => {
  const { t } = useTranslation();
  const [selectedSection, setSelectedSection] = useState(null);

  const handleSectionClick = (section) => {
    setSelectedSection(section === selectedSection ? null : section);
  };

  // ✅ faqs ko array ke roop me lo (returnObjects: true)
  const faqs = t("homepage.faqs", { returnObjects: true });

  const pageStyle = {
    backgroundImage: "url('/assets/tap-water.gif')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px',
    color: 'white',
    textAlign: 'center',
    fontFamily: "'Segoe UI', sans-serif",
    position: 'relative'
  };

  return (
    <div style={pageStyle}>
      <div className="homepage-content">
        <h1>{t("homepage.title")}</h1>
        <p>{t("homepage.subtitle")}</p>
        <div className="card-container">
          <div
            className="info-card"
            onClick={() => handleSectionClick('about')}
          >
            {t("homepage.about")}
          </div>
          <div
            className="info-card"
            onClick={() => handleSectionClick('faq')}
          >
            {t("homepage.faq")}
          </div>
        </div>
        {selectedSection === 'about' && (
          <div className="slide-in">
            <AboutCard />
          </div>
        )}
        {selectedSection === 'faq' && (
          <div className="slide-in">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </div>
        )}
      </div>
      {/* BOTTOM CENTER INFO BOX ONLY THIS LINE ADDED */}
      <div className="bottom-info-box">
        Controlled and Managed by Ministry of Water Supply Department, Lucknow
      </div>
    </div>
  );
};

export default HomePage;
