import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell, HeartHandshake, Menu, X, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { key: 'home', path: '/' },
    { key: 'mentorship', path: '/mentors' },
    { key: 'training', path: '/training' },
    { key: 'jobs', path: '/jobs' },
    { key: 'community', path: '/community' },
    { key: 'admin', path: '/admin' },
  ];

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'id' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <div className="nav-left">
          <Link to="/" className="brand">
            <div className="brand-icon">
              <HeartHandshake size={20} />
            </div>
            <span className="brand-text">Parity<br/>Pathways</span>
          </Link>
          
          <div className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            {navLinks.map((link) => (
              <Link 
                key={link.key} 
                to={link.path}
                className={location.pathname === link.path ? 'active' : ''}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t(`nav.${link.key}`)}
              </Link>
            ))}
          </div>
        </div>

        <div className="nav-right">
          <button className="lang-toggle-btn" onClick={toggleLanguage} title="Toggle Language" style={{background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-color)'}}>
            <Globe size={20} />
            <span style={{ fontSize: '14px', fontWeight: '500' }}>{i18n.language.toUpperCase()}</span>
          </button>
          <button className="notification-btn">
            <Bell size={20} />
          </button>
          <div className="profile-dropdown">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
              alt="Profile" 
              className="profile-pic"
            />
            <span className="profile-name">Alya ∨</span>
          </div>
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
