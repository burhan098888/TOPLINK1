import React from 'react';
import styles from '../css/About.module.css';

const About = () => {
  return (
    <div className={styles.aboutSection}>
      <div className={styles.overlay}>
        <div className={styles.content}>
          <h2 className={styles.heading}>Tentang Kami</h2>
          <p className={styles.description}>
            PT. Yus Telecom Indonesia adalah perusahaan berbasis teknologi informasi yang berperan sebagai supplier produk digital. Kami menyediakan layanan untuk berbagai transaksi elektronik seperti produk pulsa atau paket data, top-up e-wallet, voucher game, serta produk PLN Prepaid dan transaksi digital lainnya dari para penyedia layanan operator telekomunikasi ke perusahaan/distributor produk digital hingga ke end customer
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;