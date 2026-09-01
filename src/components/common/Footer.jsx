import React from 'react';
import { MapPin, Mail, Phone, ArrowUp } from 'lucide-react';
import { departmentInfo, navigationLinks } from '../../data/departmentData';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer__container">
        {/* Top Footer Grid */}
        <div className="footer__grid">
          {/* Column 1: Institution & Department Info */}
          <div className="footer__col footer__col--brand">
            <div className="footer__brand-header">
              <div className="footer__logo-placeholder">
                {departmentInfo.logoUrl ? (
                  <img src={departmentInfo.logoUrl} alt="BIET Logo" className="footer__logo-img" />
                ) : (
                  <span>BIET Logo</span>
                )}
              </div>
              <div>
                <h3 className="footer__inst-name">{departmentInfo.institution}</h3>
                <p className="footer__dept-name">{departmentInfo.department}</p>
              </div>
            </div>
            <p className="footer__tagline">
              Affiliated to Visvesvaraya Technological University (VTU), Belagavi & Approved by AICTE, New Delhi.
            </p>
            <div className="footer__address">
              <MapPin size={16} className="footer__icon" />
              <span>{departmentInfo.location}</span>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="footer__col">
            <h4 className="footer__col-title">Navigation</h4>
            <ul className="footer__link-list">
              {navigationLinks.map((link) => (
                <li key={link.id}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Info */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact Information</h4>
            <div className="footer__contact-list">
              <div className="footer__contact-item">
                <MapPin size={16} className="footer__icon" />
                <span>{departmentInfo.institution}, Davanagere, Karnataka</span>
              </div>
              <div className="footer__contact-item">
                <Mail size={16} className="footer__icon" />
                <span>Department contact info to be updated</span>
              </div>
              <div className="footer__contact-item">
                <Phone size={16} className="footer__icon" />
                <span>Phone directory to be added</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {new Date().getFullYear()} {departmentInfo.institutionShort} — {departmentInfo.department}
          </p>
          
          <button 
            type="button" 
            className="footer__back-to-top" 
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
