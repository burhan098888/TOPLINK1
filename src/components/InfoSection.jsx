import React, { useEffect, useRef } from 'react';
import '../css/InfoSection.css';

const InfoSection = () => {
  const carouselRef = useRef(null);

  useEffect(() => {
    // Import Bootstrap JS dynamically for carousel functionality
    import('bootstrap/dist/js/bootstrap.bundle.min.js').then((bootstrap) => {
      if (carouselRef.current) {
        new bootstrap.Carousel(carouselRef.current, {
          interval: 5000,
          wrap: true
        });
      }
    });
  }, []);

  const handlePrevClick = () => {
    const carousel = carouselRef.current;
    if (carousel) {
      import('bootstrap/dist/js/bootstrap.bundle.min.js').then((bootstrap) => {
        const bsCarousel = bootstrap.Carousel.getInstance(carousel);
        if (bsCarousel) {
          bsCarousel.prev();
        }
      });
    }
  };

  const handleNextClick = () => {
    const carousel = carouselRef.current;
    if (carousel) {
      import('bootstrap/dist/js/bootstrap.bundle.min.js').then((bootstrap) => {
        const bsCarousel = bootstrap.Carousel.getInstance(carousel);
        if (bsCarousel) {
          bsCarousel.next();
        }
      });
    }
  };

  return (
    <section className="info-section">
      <div className="container">
        <div className="row align-items-center mb-4">
          <div className="col-md-6">
            <h2>Informasi Terbaru</h2>
          </div>
          <div className="col-md-6 text-end">
            <div className="carousel-controls">
              <button 
                className="btn btn-outline-primary me-2" 
                onClick={handlePrevClick}
                aria-label="Previous slide"
              >
                <i className="fas fa-arrow-left"></i>
              </button>
              <button 
                className="btn btn-outline-primary" 
                onClick={handleNextClick}
                aria-label="Next slide"
              >
                <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
        
        <div 
          id="infoCarousel" 
          className="carousel slide" 
          data-bs-ride="carousel"
          ref={carouselRef}
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img 
                src="https://yuscom.co.id/wp-content/uploads/2024/04/banner-aplikasi-01-1024x328.webp" 
                className="d-block w-100" 
                alt="Banner Aplikasi 1"
                loading="lazy"
              />
            </div>
            <div className="carousel-item">
              <img 
                src="https://yuscom.co.id/wp-content/uploads/2024/04/banner-aplikasi-02-1024x328.webp" 
                className="d-block w-100" 
                alt="Banner Aplikasi 2"
                loading="lazy"
              />
            </div>
          </div>
          
          {/* Carousel indicators */}
          <div className="carousel-indicators">
            <button 
              type="button" 
              data-bs-target="#infoCarousel" 
              data-bs-slide-to="0" 
              className="active" 
              aria-current="true" 
              aria-label="Slide 1"
            ></button>
            <button 
              type="button" 
              data-bs-target="#infoCarousel" 
              data-bs-slide-to="1" 
              aria-label="Slide 2"
            ></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;