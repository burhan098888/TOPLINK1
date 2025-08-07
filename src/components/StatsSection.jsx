import React, { useState, useEffect, useRef } from 'react';
import "../css/StatsSection.css";


const StatsSection = () => {
  const [counters, setCounters] = useState({
    transactions: 0,
    products: 0,
    integrations: 0
  });
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  const targetValues = {
    transactions: 100000,
    products: 6000,
    integrations: 600
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounters();
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounters = () => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      setCounters({
        transactions: Math.floor(targetValues.transactions * easeOutQuart),
        products: Math.floor(targetValues.products * easeOutQuart),
        integrations: Math.floor(targetValues.integrations * easeOutQuart)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounters(targetValues);
      }
    }, stepDuration);
  };

  const formatNumber = (num) => {
    return num.toLocaleString('id-ID');
  };

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="container">
        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <div className="stat-card">
              <div className="stat-icon">
                <img 
                  src="https://yuscom.co.id/wp-content/uploads/2023/07/Transaksi-Harian-150x150.png" 
                  alt="Transaksi Harian" 
                  className="img-fluid"
                />
              </div>
              <div className="stat-content">
                <h3 className="stat-number">{formatNumber(counters.transactions)}+</h3>
                <p className="stat-desc">Transaksi Harian</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="stat-card">
              <div className="stat-icon">
                <img 
                  src="https://yuscom.co.id/wp-content/uploads/2023/07/produk-digital-150x150.png" 
                  alt="Produk Digital" 
                  className="img-fluid"
                />
              </div>
              <div className="stat-content">
                <h3 className="stat-number">{formatNumber(counters.products)}+</h3>
                <p className="stat-desc">Produk Digital</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="stat-card">
              <div className="stat-icon">
                <img 
                  src="https://yuscom.co.id/wp-content/uploads/2023/07/integrasi-userku-150x150.png" 
                  alt="Integrasi YuserKu" 
                  className="img-fluid"
                />
              </div>
              <div className="stat-content">
                <h3 className="stat-number">{formatNumber(counters.integrations)}+</h3>
                <p className="stat-desc">Integrasi YuserKu</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;