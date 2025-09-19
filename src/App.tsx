import React, { useState, useEffect, useRef } from 'react';
import './BezIAgrestTattoo.css';
import EmiliaProfilowe from './EmiliaProfilowe.jpg';
import Rosl1 from './rosl1.png';
import Tattoo1 from './tattoo1.jpg';
import Tattoo2 from './tattoo2.jpg';
import Tattoo3 from './tattoo3.jpg';
import Tattoo4 from './tattoo4.jpg';
import Tattoo5 from './tattoo5.jpg';
import Tattoo6 from './tattoo6.jpg';
import Tattoo7 from './tattoo7.jpg';
import Tattoo8 from './tattoo8.jpg';

const BezIAgrestTattoo: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isLoading, setIsLoading] = useState(true);
  
  const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  
  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Intersection Observer
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.3,
    };
    
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };
    
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    if (homeRef.current) observer.observe(homeRef.current);
    if (aboutRef.current) observer.observe(aboutRef.current);
    if (galleryRef.current) observer.observe(galleryRef.current);
    if (contactRef.current) observer.observe(contactRef.current);
    
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  const galleryImages = [
    { id: 1, src: Tattoo1, category: 'floral', title: 'Kwiatowy design' },
    { id: 2, src: Tattoo2, category: 'floral', title: 'Roślinny ornament' },
    { id: 3, src: Tattoo3, category: 'realism', title: 'Realistyczny portret' },
    { id: 4, src: Tattoo4, category: 'floral', title: 'Botaniczny wzór' },
    { id: 5, src: Tattoo5, category: 'cover', title: 'Cover-up przemiany' },
    { id: 6, src: Tattoo6, category: 'realism', title: 'Detal realistyczny' },
    { id: 7, src: Rosl1, category: 'floral', title: 'Roślinna kompozycja' },
    { id: 8, src: Tattoo7, category: 'cover', title: 'Modern cover' },
    { id: 9, src: Tattoo8, category: 'realism', title: 'Artystyczny realizm' },
  ];
  
  const [activeCategory, setActiveCategory] = useState('all');
  const filteredImages = activeCategory === 'all' ? galleryImages : galleryImages.filter(img => img.category === activeCategory);

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo" onClick={() => scrollToSection('home')}>
            Bez i Agrest
          </div>
          
          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            {['home', 'about', 'gallery', 'contact'].map((section) => (
              <li key={section} className="nav-item">
                <a
                  className={`nav-link ${activeSection === section ? 'active' : ''}`}
                  onClick={() => scrollToSection(section)}
                >
                  {section === 'home' && 'Start'}
                  {section === 'about' && 'O mnie'}
                  {section === 'gallery' && 'Portfolio'}
                  {section === 'contact' && 'Kontakt'}
                </a>
              </li>
            ))}
          </ul>

          <div className={`nav-toggle ${isMenuOpen ? 'open' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
<section id="home" className="hero" ref={homeRef}>
  <div className="hero-background">
    {/* Subtle background elements */}
    <div className="hero-bg-elements">
      <div className="bg-element-1"></div>
      <div className="bg-element-2"></div>
      <div className="bg-element-3"></div>
    </div>
  </div>
  
  <div className="hero-content">
    <div className="hero-text">
      <div className="logo-wrapper">
        <h1 className="hero-title">Bez i Agrest</h1>
        <div className="title-underline"></div>
      </div>
      <p className="hero-subtitle">Artystyczne studio tatuażu</p>
      
      {/* Featured text with animation */}
      <div className="featured-text">
        <span className="featured-word">Roślinne</span>
        <span className="featured-word">Realistyczne</span>
        <span className="featured-word">Cover-up</span>
      </div>
      
      <div className="hero-buttons">
        <button className="cta-button primary" onClick={() => scrollToSection('gallery')}>
          <span className="btn-icon">✸</span>
          Zobacz portfolio
        </button>
        <button className="cta-button secondary" onClick={() => scrollToSection('contact')}>
          <span className="btn-icon">✎</span>
          Umów konsultację
        </button>
      </div>
    </div>
    
    {/* Decorative elements */}
    <div className="hero-decoration">
      <div className="deco-circle deco-1"></div>
      <div className="deco-circle deco-2"></div>
      <div className="deco-line"></div>
    </div>
  </div>
  
  <div className="scroll-indicator">
    <span className="scroll-text">
    </span>
    <div className="scroll-arrow"></div>
    
  </div>
  
  {/* Floating particles */}
  <div className="floating-particles">
    {[...Array(15)].map((_, i) => (
      <div key={i} className="particle" style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 5}s`,
        animationDuration: `${15 + Math.random() * 10}s`
      }}></div>
    ))}
  </div>
</section>

      {/* About Section */}
      <section id="about" className="about-section" ref={aboutRef}>
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
              <img src={EmiliaProfilowe} alt="Emilia - artystka tatuażu" />
            </div>
            <div className="about-content">
              <h2>O mnie</h2>
              <p>
                Jestem Emilia, pasjonatka sztuki tatuażu z ponad 8-letnim doświadczeniem. 
                Specjalizuję się w motywach roślinnych, realizmie i coverach, tworząc unikalne 
                dzieła, które stają się częścią Twojej historii.
              </p>
              <p>
                W studio Bez i Agrest stawiam na kameralną atmosferę i indywidualne podejście 
                do każdego klienta. Każdy projekt traktuję z najwyższą starannością, dbając 
                o doskonałe wykonanie i satysfakcję.
              </p>
              <div className="social-links">
                <a href="https://www.instagram.com/beziagresttatuaz" target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
                <a href="mailto:tatuaz@beziagrest.pl">
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="gallery-section" ref={galleryRef}>
        <div className="container">
          <h2>Portfolio</h2>
          <div className="gallery-filters">
            <button className={activeCategory === 'all' ? 'active' : ''} onClick={() => setActiveCategory('all')}>
              Wszystkie
            </button>
            <button className={activeCategory === 'floral' ? 'active' : ''} onClick={() => setActiveCategory('floral')}>
              Roślinne
            </button>
            <button className={activeCategory === 'realism' ? 'active' : ''} onClick={() => setActiveCategory('realism')}>
              Realizm
            </button>
            <button className={activeCategory === 'cover' ? 'active' : ''} onClick={() => setActiveCategory('cover')}>
              Covery
            </button>
          </div>

          <div className="gallery-grid">
            {filteredImages.map((image) => (
              <div key={image.id} className="gallery-item">
                <img src={image.src} alt={image.title} />
                <div className="gallery-overlay">
                  <h4>{image.title}</h4>
                  <p>{image.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section" ref={contactRef}>
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Kontakt</h2>
              <div className="contact-details">
                <div className="contact-item">
                  <h3>Adres</h3>
                  <p>Wincentego Pola 7</p>
                  <p>58-500 Jelenia Góra</p>
                </div>
                <div className="contact-item">
                  <h3>Telefon</h3>
                  <p>+48 123 456 789</p>
                </div>
                <div className="contact-item">
                  <h3>Email</h3>
                  <p>tatuaz@beziagrest.pl</p>
                </div>
                <div className="contact-item">
                  <h3>Godziny</h3>
                  <p>Pon-Pt: 10:00-18:00</p>
                  <p>Sob: 10:00-14:00</p>
                </div>
              </div>
            </div>

            <div className="map-container">
              <h3>Znajdź mnie</h3>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2518.869232314035!2d15.732611776806058!3d50.902571971593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470ed7b1b7b0b0a1%3A0x7d0b2b2b2b2b2b2b!2sWincentego%20Pola%207%2C%2058-500%20Jelenia%20G%C3%B3ra!5e0!3m2!1spl!2spl!4v1691234567890!5m2!1spl!2spl"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokalizacja studio tatuażu"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Bez i Agrest</h3>
              <p>Artystyczne studio tatuażu</p>
            </div>
            <div className="footer-section">
              <p>© 2024 Bez i Agrest Tattoo</p>
              <p>Wszelkie prawa zastrzeżone</p>
            </div>
            <div className="footer-section">
              <div className="social-icons">
                <a href="https://www.instagram.com/beziagresttatuaz" target="_blank" rel="noopener noreferrer">
                  IG
                </a>
                <a href="https://www.facebook.com/beziagrest" target="_blank" rel="noopener noreferrer">
                  FB
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BezIAgrestTattoo;