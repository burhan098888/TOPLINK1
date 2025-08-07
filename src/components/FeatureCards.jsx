import React from 'react';
import styles from '../css/FeatureCards.module.css';

const features = [
  {
    title: 'Legalitas',
    description: 'Perusahaan sah secara hukum dengan legalitas PT. Yus Telecom Indonesia',
  },
  {
    title: 'Official Partner',
    description: 'Resmi menjadi Authorized Channel Partner Indosat Ooredoo Hutchison',
  },
  {
    title: '6000+ Produk',
    description: 'Produk digital dengan kualitas terbaik dan terlengkap.',
  },
  {
    title: '100.000+ Transaksi',
    description: 'Berbagai pilihan transaksi dan telah melayani ratusan transaksi setiap harinya.',
  },
];

const FeatureCards = () => {
  return (
    <div className={styles.container}>
      {features.map((feature, index) => (
        <div key={index} className={styles.card}>
          <h3 className={styles.title}>{feature.title}</h3>
          <p className={styles.description}>{feature.description}</p>
        </div>
      ))}
    </div>
  );
};

export default FeatureCards;