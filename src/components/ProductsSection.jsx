import React from 'react';
import '../css/ProductsSection.css';

const ProductsSection = () => {
  const products = [
    {
      icon: "https://yuscom.co.id/wp-content/uploads/2023/07/Pulsa-Isi-Ulang-150x150.png",
      title: "Pulsa Isi Ulang",
      description: "Pulsa All Provider dengan harga yang kompetitif",
      alt: "Pulsa Isi Ulang"
    },
    {
      icon: "https://yuscom.co.id/wp-content/uploads/2023/07/paket-internet-150x150.png",
      title: "Data Internet",
      description: "Paket Data Internet dengan harga kompetitif",
      alt: "Data Internet"
    },
    {
      icon: "https://yuscom.co.id/wp-content/uploads/2023/07/nelpon-dan-sms-150x150.png",
      title: "Telpon dan SMS",
      description: "Paket Nelpon dan SMS dari semua provider",
      alt: "Telpon dan SMS"
    },
    {
      icon: "https://yuscom.co.id/wp-content/uploads/2023/07/listrik-150x150.png",
      title: "Tagihan Listrik",
      description: "Pembelian Token listrik dan Pembayaran tagihan",
      alt: "Tagihan Listrik"
    },
    {
      icon: "https://yuscom.co.id/wp-content/uploads/2023/07/uang-digital-150x150.png",
      title: "Uang Digital",
      description: "Top Up saldo e-money seperti Dana, Gopay, Dll",
      alt: "Uang Digital"
    },
    {
      icon: "https://yuscom.co.id/wp-content/uploads/2023/07/voc-game-150x150.png",
      title: "Voucher Game",
      description: "Top-up Freefire, Mobile Legend, dll",
      alt: "Voucher Game"
    }
  ];

  return (
    <section id="products" className="products-section">
      <div className="container">
        <div className="text-center mb-5">
          <h2>
            Kami menyediakan<br />
            Produk Digital Dengan Kualitas Nomor Satu
          </h2>
        </div>
        
        <div className="row mb-4">
          {products.slice(0, 3).map((product, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="product-card">
                <div className="product-icon">
                  <img 
                    src={product.icon} 
                    alt={product.alt} 
                    className="img-fluid"
                    loading="lazy"
                  />
                </div>
                <h4>{product.title}</h4>
                <p>{product.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="row mb-4">
          {products.slice(3, 6).map((product, index) => (
            <div key={index + 3} className="col-md-4 mb-4">
              <div className="product-card">
                <div className="product-icon">
                  <img 
                    src={product.icon} 
                    alt={product.alt} 
                    className="img-fluid"
                    loading="lazy"
                  />
                </div>
                <h4>{product.title}</h4>
                <p>{product.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <a 
            href="https://t.me/yuscomchannel" 
            className="btn btn-primary btn-lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Harga Selengkapnya
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;