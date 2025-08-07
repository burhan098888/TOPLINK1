import React from 'react';
import '../css/BenefitsSection.css'; 

const BenefitsSection = () => {
  const benefits = [
    {
      icon: "https://yuscom.co.id/wp-content/uploads/2023/07/cs-24-jam-150x150.png",
      title: "Layanan CS",
      subtitle: "24 Jam",
      alt: "CS 24 Jam"
    },
    {
      icon: "https://yuscom.co.id/wp-content/uploads/2023/07/produk-digital-150x150.png",
      title: "Produk",
      subtitle: "Kompetitif",
      alt: "Produk Kompetitif"
    },
    {
      icon: "https://yuscom.co.id/wp-content/uploads/2023/07/produk-berkualitas-150x150.png",
      title: "Produk",
      subtitle: "Berkualitas",
      alt: "Produk Berkualitas"
    },
    {
      icon: "https://yuscom.co.id/wp-content/uploads/2023/07/negotiable-150x150.png",
      title: "Harga",
      subtitle: "Negotiabel",
      alt: "Harga Negotiabel"
    }
  ];

  return (
    <section className="benefits-section">
      <div className="container"> 
        <div className="text-center mb-5">
          <h2>Benefit yang kami tawarkan</h2>
          <p className="lead">
            Kami menyediakan produk digital untuk kebutuhan Bisnis maupun personal 
            dengan kualitas nomor satu
          </p>
        </div>
        
        <div className="row justify-content-center"> 
          {benefits.map((benefit, index) => (
            <div key={index} className="col-lg-3 col-md-6 col-sm-6 mb-4"> 
              <div className="benefit-card">
                <div className="benefit-icon">
                  <img 
                    src={benefit.icon} 
                    alt={benefit.alt} 
                    className="img-fluid"
                    loading="lazy"
                  />
                </div>
                <h4>
                  {benefit.title}<br />
                  {benefit.subtitle}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;