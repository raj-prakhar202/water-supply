import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navbar
      "home": "Home",
      "loginNav": "Login",
      "registerNav": "Register",

      // Common
      "forgotPassword": "Forgot Password",
      "dashboard": "Dashboard",
      "updatePassword": "Update Password",
      "emailPlaceholder": "Enter your registered email",
      "newPasswordPlaceholder": "New Password (6-8 characters)",
      "confirmPasswordPlaceholder": "Confirm New Password",

      // ✅ Homepage
      "homepage": {
        "title": "Welcome to Water Supply Management App",
        "subtitle": "Ensuring clean water for every locality, every home💧.",
        "about": "About Us !!",
        "faq": "Frequently Asked Questions ?",
        "faqs": [
          {
            "question": "How do I report a water issue?",
            "answer": "Go to 'Submit Water Report' from the dashboard."
          },
          {
            "question": "How often is billing generated?",
            "answer": "Every month, based on meter readings."
          },
          {
            "question": "Can I remove my water connection?",
            "answer": "Yes, request it through 'Remove Connection'."
          }
        ]
      },

      // ✅ Login page
      "loginTitle": "Login",
      "loginSuccess": "✅ Login successful",
      "loginFailed": "❌ Login failed",
      "serverError": "❌ Server error, please try again",
      "fillAllFields": "❗Please fill all fields including role.",
      "emailAddress": "Registered Email Address",
      "password": "Password",
      "selectRole": "Select Role",
      "roleUser": "User",
      "roleAdmin": "Admin",
      "dontShare": "Don't share your credentials",

      // ✅ Register page
      "register": {
        "title": "Register",
        "namePlaceholder": "Enter your full name",
        "emailPlaceholder": "Enter your email",
        "selectRole": "Select Role",
        "user": "User",
        "admin": "Admin",
        "passwordPlaceholder": "Enter password (6-8 characters)",
        "confirmPasswordPlaceholder": "Confirm your password",
        "button": "Register"
      },

      "errors": {
        "passwordMismatch": "❌ Passwords do not match",
        "passwordTooShort": "❌ Password must be at least 6 characters",
        "passwordTooLong": "❌ Password must not exceed 8 characters",
        "registrationFailed": "❌ Registration failed",
        "serverError": "❌ Server error, please try again"
      },
      "success": {
        "registered": "✅ Registration successful!"
      }
    }
  },

  hi: {
    translation: {
      // Navbar
      "home": "मुखपृष्ठ",
      "loginNav": "लॉगिन",
      "registerNav": "रजिस्टर",

      // Common
      "forgotPassword": "पासवर्ड भूल गए",
      "dashboard": "डैशबोर्ड",
      "updatePassword": "पासवर्ड अपडेट करें",
      "emailPlaceholder": "अपना रजिस्टर्ड ईमेल डालें",
      "newPasswordPlaceholder": "नया पासवर्ड (6-8 अक्षर)",
      "confirmPasswordPlaceholder": "नया पासवर्ड फिर से डालें",

      // ✅ Homepage
      "homepage": {
        "title": "जल आपूर्ति प्रबंधन ऐप में आपका स्वागत है",
        "subtitle": "हर मोहल्ले, हर घर के लिए स्वच्छ जल सुनिश्चित करना।",
        "about": "हमारे बारे में",
        "faq": "अक्सर पूछे जाने वाले प्रश्न",
        "faqs": [
          {
            "question": "मैं पानी से संबंधित समस्या कैसे रिपोर्ट करूं?",
            "answer": "'डैशबोर्ड' से 'पानी रिपोर्ट सबमिट करें' पर जाएं।"
          },
          {
            "question": "बिलिंग कितनी बार जनरेट होती है?",
            "answer": "हर महीने, मीटर रीडिंग के आधार पर।"
          },
          {
            "question": "क्या मैं अपना पानी कनेक्शन हटवा सकता हूँ?",
            "answer": "हाँ, 'कनेक्शन हटाएं' से रिक्वेस्ट करें।"
          }
        ]
      },

      // ✅ Login page
      "loginTitle": "लॉगिन",
      "loginSuccess": "✅ लॉगिन सफल",
      "loginFailed": "❌ लॉगिन असफल",
      "serverError": "❌ सर्वर त्रुटि, कृपया पुनः प्रयास करें",
      "fillAllFields": "❗कृपया सभी फ़ील्ड भरें (भूमिका सहित)।",
      "emailAddress": "रजिस्टर्ड ईमेल एड्रेस",
      "password": "पासवर्ड",
      "selectRole": "भूमिका चुनें",
      "roleUser": "उपयोगकर्ता",
      "roleAdmin": "प्रशासक",
      "dontShare": "अपनी जानकारी किसी से साझा न करें",

      // ✅ Register page
      "register": {
        "title": "रजिस्टर",
        "namePlaceholder": "अपना पूरा नाम डालें",
        "emailPlaceholder": "अपना ईमेल डालें",
        "selectRole": "भूमिका चुनें",
        "user": "उपयोगकर्ता",
        "admin": "प्रशासक",
        "passwordPlaceholder": "पासवर्ड डालें (6-8 अक्षर)",
        "confirmPasswordPlaceholder": "पासवर्ड फिर से डालें",
        "button": "रजिस्टर करें"
      },

      "errors": {
        "passwordMismatch": "❌ पासवर्ड मेल नहीं खा रहे",
        "passwordTooShort": "❌ पासवर्ड कम से कम 6 अक्षरों का होना चाहिए",
        "passwordTooLong": "❌ पासवर्ड 8 अक्षरों से ज़्यादा नहीं होना चाहिए",
        "registrationFailed": "❌ रजिस्ट्रेशन असफल रहा",
        "serverError": "❌ सर्वर त्रुटि, कृपया पुनः प्रयास करें"
      },
      "success": {
        "registered": "✅ रजिस्ट्रेशन सफल रहा!"
      }
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false }
});

export default i18n;
