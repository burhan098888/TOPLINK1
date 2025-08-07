import React, { useState, useEffect } from 'react';
import '../css/TestimonialSection.css';

// Testimonial Card Component
const TestimonialCard = ({ name, rating, text }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`star ${index < rating ? 'filled' : 'empty'}`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="testimonial-card">
      <div className="testimonial-rating">{renderStars(rating)}</div>
      <div className="testimonial-text">“{text}”</div>
      <div className="testimonial-author">{name}</div>
    </div>
  );
};

// Testimonial Section Component
const TestimonialSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const testimonialsPerPage = 3;

  // Testimonial data
  const testimonials = [
    {
      id: 1,
      name: "Mitra Yuscom",
      rating: 5,
      text: "Kami selaku salah satu mitra Yuscom merasa nyaman dalam bertransaksi, dari Team yang bekerja sangat profesional, Kestabilan internet yang terjaga, serta harga produk yang bisa di bilang sangat bersaing, serta pelayanan komplain yg terjaga selama 24 jam nonstop",
    },
    {
      id: 2,
      name: "Mitra Yuscom",
      rating: 4,
      text: "Kami telah bekerja sama dengan server pulsa YUSCOM selama beberapa bulan, dan kami puas dengan layanan yang diberikan produk yg diambil stabil dan dapat diandalkan, Selain itu, memiliki kecepatan transaksi yang efisien",
    },
    {
      id: 3,
      name: "Mitra Yuscom",
      rating: 4,
      text: "Menurutku selama menjalin kerja sama dengan yuscom cukup memuaskan baik dari segi pelayanan, komunikasi dan kualitas produknya, untuk itu semoga kedepannya bisa dipertahankan dan lebih maju lagi untuk yuscom dan team disana",
    },
    {
      id: 4,
      name: "Mitra Yuscom",
      rating: 4,
      text: "Transaksi lancar banget dan speed wedan pokoknya, dan fast respon banget customer service nya, dan tidak mengecewakan pokoknya sangat puas.",
    },
    {
      id: 5,
      name: "Mitra Yuscom",
      rating: 5,
      text: "Selama berkerja sama dengan PT YUSCOM kami merasa sangat puas dengan pelayanannya, harga produknya kompetitif dan tergolong murah, terima kasih PT YUSCOM.",
    },
  ];

  const totalSlides = Math.ceil(testimonials.length / testimonialsPerPage);

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(interval);
  }, [totalSlides]);

  // Navigate to specific slide
  const goToSlide = (slideIndex) => {
    setCurrentSlide(slideIndex);
  };

  // Get testimonials for current slide
  const getCurrentTestimonials = () => {
    const startIndex = currentSlide * testimonialsPerPage;
    return testimonials.slice(startIndex, startIndex + testimonialsPerPage);
  };

  return (
    <section className="testimonial-section">
      <div className="testimonial-container">
        <div className="testimonial-header">
          <h2>Apa Kata YuserKu</h2>
        </div>
        <div className="testimonial-slider">
          <div className="testimonial-cards">
            {getCurrentTestimonials().map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                name={testimonial.name}
                rating={testimonial.rating}
                text={testimonial.text}
              />
            ))}
          </div>
          <div className="testimonial-dots">
            {Array.from({ length: totalSlides }, (_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;