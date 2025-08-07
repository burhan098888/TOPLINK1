import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../css/Header.css';
import logo from '../assets/Toplink Panjang Hitam.png';

const Header = () => {
 const [isScrolled, setIsScrolled] = useState(false);

 useEffect(() => {
  const handleScroll = () => {
       setIsScrolled(window.scrollY > 50);
    };

     window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
   }, []);

   return (
     <header className={`navbar navbar-expand-lg navbar-light fixed-top ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container">
         <Link className="navbar-brand" to="/">
           <img
             src={logo}
             alt="TopLink" 
             className="brand-logo-img"
           />
         </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Beranda</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products">Harga Produk</Link>
            </li>
            <li className="nav-item dropdown">
              <a 
                className="nav-link dropdown-toggle" 
                href="#" 
                role="button" 
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Tentang Kami
              </a>
              <ul className="dropdown-menu">
                <li><Link className="dropdown-item" to="/about">Tentang Kami</Link></li>
                <li><a className="dropdown-item" href="https://t.me/HELPDESK_YUSCOM">Kontak</a></li>
              </ul>
            </li>
            <li className="nav-item">
              <a 
                className="nav-link" 
                href="https://drive.google.com/file/d/1EdW_if1UBXqb1EslzJVvh4g6MnvnLGso/view"
                target="_blank"
                rel="noopener noreferrer"
              >
               Dokumentasi API
               </a>
             </li>
           </ul>
         </div>
       </div>
     </header>
 );
};

export default Header;