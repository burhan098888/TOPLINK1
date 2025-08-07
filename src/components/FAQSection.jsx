import React, { useState } from 'react';
import '../css/FaqSection.css';

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqData = [
    {
      question: "Bagaimana cara deposit agar dapat melakukan transaksi?",
      answer: "Anda dapat melakukan deposit melalui berbagai metode pembayaran yang tersedia seperti transfer bank, e-wallet, atau virtual account. Setelah deposit berhasil, saldo akan otomatis masuk ke akun Anda dan siap digunakan untuk transaksi."
    },
    {
      question: "Bagaimana cara daftar menjadi agen produk di Yuscom?",
      answer: "Untuk menjadi agen Yuscom, Anda perlu mendaftar melalui form registrasi di website kami. Lengkapi data diri, informasi server, dan dokumen yang diperlukan. Setelah verifikasi selesai, Anda dapat mulai menjual produk dengan harga agen."
    },
    {
      question: "Yuscom menerima transaksi via apa saja?",
      answer: "Yuscom menerima transaksi melalui berbagai channel seperti website, API, SMS, Telegram bot, dan aplikasi mobile. Kami juga mendukung integrasi dengan sistem POS dan platform e-commerce."
    },
    {
      question: "List produk dan harga bisa dilihat dimana?",
      answer: "Daftar lengkap produk dan harga dapat dilihat di dashboard member setelah login, atau Anda dapat menghubungi customer service kami untuk mendapatkan price list terbaru. Harga dapat berbeda untuk member dan agen."
    },
    {
      question: "Apakah Yuscom memiliki Webrepport?",
      answer: "Ya, Yuscom menyediakan web report lengkap yang dapat diakses 24/7. Anda dapat melihat history transaksi, laporan keuangan, statistik penjualan, dan monitoring real-time melalui dashboard yang user-friendly."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      <section className="faq-section">
        <div className="faq-container">
          <div className="faq-header">
            <h2>Pertanyaan Yang Sering Diajukan</h2>
          </div>
          
          <div className="faq-list">
            {faqData.map((faq, index) => (
              <div key={index} className={`faq-item ${activeIndex === index ? 'active' : ''}`}>
                <div className="faq-question" onClick={() => toggleFAQ(index)}>
                  <h3>{faq.question}</h3>
                  <span className="faq-icon">
                    {activeIndex === index ? '−' : '+'}
                  </span>
                </div>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="consultation-section">
        <div className="faq-container">
          <h2>Ada Pertanyaan? Konsultasi Sekarang!</h2>
          <button className="consultation-btn">Hubungi Kami</button>
        </div>
      </section>
    </>
  );
};

export default FAQSection;