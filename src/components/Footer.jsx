import React from 'react';
import '../css/Footer.css';
import logo from '../assets/Logo Toplink White.png'; // Adjust the path as necessary

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
         
          <div className="footer-section company-info">
            <div className="company-logo">
              <img src={logo} 
              alt="Yuscom" 
              className="footer-logo" />
            </div>
            <div className="company-details">
              <h3>PT. Yus Telecom Indonesia</h3>
              <address>
                 Jl. Bangka Raya 3 No.40, RT.14/RW.3, Pela Mampang,<br />
                Kec. Mampang Prpt., Kota Jakarta Selatan,<br />
                Daerah Khusus Ibukota Jakarta 12170.
              </address>
            </div>
          </div>

         
          <div className="footer-section">
            <h4>Tentang Kami</h4>
            <ul className="footer-links">
              <li><a href="/profil">Profil</a></li>
              <li><a href="/harga-produk">Harga Produk</a></li>
              <li><a href="/kontak">Kontak</a></li>
            </ul>
          </div>

          {/* Ecosystem Section */}
          <div className="footer-section">
            <h4>Yuscorp Ecosystem</h4>
            <ul className="footer-links">
              <li><a href="/kioser">Kioser</a></li>
              <li><a href="/serpul">Serpul</a></li>
              <li><a href="/digitalkan">Digitalkan</a></li>
            </ul>
          </div>

          
          <div className="footer-section">
            <h4>Hubungi Kami</h4>
            <div className="contact-info">
              <a href="https://t.me/YuscomOfficial" className="contact-link telegram">
                <span className="contact-icon">📱</span>
                YuscomOfficial
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; 2024 Yuscom by Yuscorp</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
