import React, { useState, useEffect, useRef } from 'react';
import { Search, Menu, X, Phone, Mail, MapPin, ChevronDown } from 'lucide-react';
import { departmentInfo, navigationLinks } from '../../data/departmentData';
import Button from '../ui/Button';
import './Header.css';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const dropdownTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (linkId) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(linkId);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const toggleMobileSubmenu = (linkId) => {
    setMobileExpanded(prev => ({
      ...prev,
      [linkId]: !prev[linkId]
    }));
  };

  const closeAll = () => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setContactModalOpen(false);
    setActiveDropdown(null);
  };

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__container">
        {/* Left Side: Official BIET Logo & Titles */}
        <a href="#home" className="header__brand" onClick={closeAll}>
          <div className="header__logo-container" aria-label="BIET Logo">
            {departmentInfo.logoUrl ? (
              <img 
                src={departmentInfo.logoUrl} 
                alt="BIET Logo" 
                className="header__logo-img" 
              />
            ) : (
              <span className="header__logo-text">BIET Logo</span>
            )}
          </div>
          <div className="header__titles">
            <span className="header__institution">{departmentInfo.institution}</span>
            <span className="header__department">{departmentInfo.department}</span>
          </div>
        </a>

        {/* Desktop Navigation Links with Dropdowns */}
        <nav className="header__nav" aria-label="Main Navigation">
          <ul className="header__nav-list">
            {navigationLinks.map((link) => {
              const hasChildren = Boolean(link.children && link.children.length > 0);
              const isDropdownOpen = activeDropdown === link.id;

              if (hasChildren) {
                return (
                  <li 
                    key={link.id} 
                    className="header__nav-item header__nav-item--has-dropdown"
                    onMouseEnter={() => handleMouseEnter(link.id)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button 
                      type="button"
                      className={`header__nav-link ${isDropdownOpen ? 'header__nav-link--active' : ''}`}
                      onClick={() => setActiveDropdown(isDropdownOpen ? null : link.id)}
                      aria-expanded={isDropdownOpen}
                    >
                      <span>{link.label}</span>
                      <ChevronDown size={14} className={`header__chevron ${isDropdownOpen ? 'header__chevron--open' : ''}`} />
                    </button>

                    {/* Dropdown Menu */}
                    {isDropdownOpen && (
                      <div className="header__dropdown-menu">
                        <ul className="header__dropdown-list">
                          {link.children.map((child) => (
                            <li key={child.id} className="header__dropdown-item">
                              <a 
                                href={child.href} 
                                className="header__dropdown-link"
                                onClick={() => setActiveDropdown(null)}
                              >
                                {child.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={link.id} className="header__nav-item">
                  <a href={link.href} className="header__nav-link">
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Side Actions */}
        <div className="header__actions">
          <button 
            type="button" 
            className="header__icon-btn" 
            aria-label="Search department website"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <Search size={18} />
          </button>
          
          <Button 
            variant="primary" 
            size="sm" 
            className="header__contact-btn"
            onClick={() => setContactModalOpen(true)}
          >
            Contact Us
          </Button>

          {/* Mobile Hamburger Toggle */}
          <button 
            type="button" 
            className="header__mobile-toggle"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu with Accordion Submenus */}
      {mobileMenuOpen && (
        <div className="header__mobile-drawer">
          <nav className="header__mobile-nav">
            <ul className="header__mobile-nav-list">
              {navigationLinks.map((link) => {
                const hasChildren = Boolean(link.children && link.children.length > 0);
                const isExpanded = mobileExpanded[link.id];

                if (hasChildren) {
                  return (
                    <li key={link.id} className="header__mobile-item">
                      <div className="header__mobile-link-row">
                        <a 
                          href={link.href} 
                          className="header__mobile-nav-link"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {link.label}
                        </a>
                        <button 
                          type="button"
                          className="header__mobile-expand-btn"
                          onClick={() => toggleMobileSubmenu(link.id)}
                          aria-label={`Toggle ${link.label} submenu`}
                        >
                          <ChevronDown size={18} className={`header__chevron ${isExpanded ? 'header__chevron--open' : ''}`} />
                        </button>
                      </div>
                      
                      {isExpanded && (
                        <ul className="header__mobile-sublist">
                          {link.children.map((child) => (
                            <li key={child.id}>
                              <a 
                                href={child.href} 
                                className="header__mobile-sublink"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {child.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={link.id} className="header__mobile-item">
                    <a 
                      href={link.href} 
                      className="header__mobile-nav-link"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="header__mobile-actions">
              <Button 
                variant="primary" 
                size="md" 
                className="header__mobile-contact-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setContactModalOpen(true);
                }}
              >
                Contact Us
              </Button>
            </div>
          </nav>
        </div>
      )}

      {/* Search Overlay / Bar */}
      {searchOpen && (
        <div className="header__search-bar">
          <div className="container header__search-container">
            <Search size={20} className="header__search-input-icon" />
            <input 
              type="text" 
              placeholder="Search CSE Department (Academics, Faculty, Activities...)" 
              className="header__search-input"
              autoFocus
            />
            <button 
              type="button" 
              className="header__search-close" 
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Contact Modal */}
      {contactModalOpen && (
        <div className="header__modal-backdrop" onClick={() => setContactModalOpen(false)}>
          <div className="header__modal" onClick={(e) => e.stopPropagation()}>
            <div className="header__modal-header">
              <h3 className="header__modal-title">Contact Department</h3>
              <button 
                type="button" 
                className="header__modal-close" 
                onClick={() => setContactModalOpen(false)}
                aria-label="Close contact modal"
              >
                <X size={20} />
              </button>
            </div>
            <div className="header__modal-body">
              <p className="header__modal-inst">{departmentInfo.institution}</p>
              <p className="header__modal-dept">{departmentInfo.department}</p>
              
              <div className="header__modal-info-list">
                <div className="header__modal-info-item">
                  <MapPin size={18} className="header__modal-info-icon" />
                  <span>{departmentInfo.location}</span>
                </div>
                <div className="header__modal-info-item">
                  <Mail size={18} className="header__modal-info-icon" />
                  <span>Department contact info to be updated</span>
                </div>
                <div className="header__modal-info-item">
                  <Phone size={18} className="header__modal-info-icon" />
                  <span>Phone directory to be added</span>
                </div>
              </div>
            </div>
            <div className="header__modal-footer">
              <Button variant="outline" size="sm" onClick={() => setContactModalOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
