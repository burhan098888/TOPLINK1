import React from 'react';
import '../css/TestimonialCard.css';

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

const TestimonialCard = ({ name, rating, text, className = '' }) => {

  return (
    <div className={`testimonial-card ${className}`}>
      <div className="testimonial-rating">
        {renderStars(rating)}
      </div>
      <blockquote className="testimonial-text">
        {text}
      </blockquote>
      <div className="testimonial-author">
        {name}
      </div>
    </div>
  );
};

export default TestimonialCard;
