import React from 'react';
import { useNavigate } from 'react-router-dom';
import "../css/HeroSection.css";
import laptop from "../assets/laptop.png";

const HeroSection = () => {
  const navigate = useNavigate();

  const handleOpenRegistration = () => {
    navigate('/register');
  };

  return (
    <section id="home" className="hero-section d-flex justify-content-center align-items-center">
      <div className="container text-center">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-12">
            <div className="hero-content">
              <h1 className="hero-title">
                Jadikan bisnis Anda lebih mudah dengan TopLink. Akses 6.000+ produk digital,
                termasuk pulsa, paket data, dan token listrik, dengan sistem yang cepat dan aman
              </h1>
              <button
                onClick={handleOpenRegistration}
                className="btn btn-primary btn-lg mt-4"
              >
                Daftar Sekarang
              </button>
              <img
                src={laptop}
                alt="Statistik Produk Digital"
                className="hero-badge"
              />
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;