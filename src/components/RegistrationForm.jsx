import React, { useState } from 'react';
import Header from '../components/Header';
import '../css/RegistrationForm.css';

// Component RegistrationForm yang menampilkan modal formulir pendaftaran
const RegistrationForm = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    serverName: '',
    ownerName: '',
    ownerAddress: '',
    phoneNumber: '',
    telegramUsername: '',
    ipAddress: '',
    jabberId: '',
    reportUrl: '',
    transactionPin: '',
    ipPassword: ''
  });
  
  // State untuk menampilkan pesan sukses atau error
  const [message, setMessage] = useState('');

  // Handler untuk memperbarui state saat input berubah
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handler untuk mengirimkan formulir
  const handleSubmit = (e) => {
    e.preventDefault();
    // Di sini Anda bisa menambahkan logika untuk mengirim data ke API
    console.log('Form submitted:', formData);
    
    // Menampilkan pesan sukses sebagai pengganti alert()
    setMessage('Pendaftaran berhasil dikirim!');
    
    // Menutup modal setelah 2 detik
    setTimeout(() => {
      setMessage('');
      onClose();
    }, 2000);
  };

  // Jika modal tidak terbuka, jangan tampilkan apa-apa
  if (!isOpen) return null;

  return (
    <div className="registration-modal-overlay" onClick={onClose}>
      <div className="registration-modal" onClick={(e) => e.stopPropagation()}>
        <div className="registration-header">
          <h2>Pendaftaran YuserKu</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="registration-content">
          <div className="registration-guide">
            <h3>Panduan</h3>
            <ul>
              <li>✓ Sebelum menekan tombol "Daftar Sekarang" pastikan data yang kamu masukan sudah benar.</li>
              <li>✓ Jika kamu memiliki kendala dalam proses ini, kamu bisa Hubungi Operator</li>
              <li>✓ Kami akan verifikasi datamu paling lambat 1 x 24 jam</li>
            </ul>
          </div>

          <form className="registration-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="serverName">Nama Server atau Aplikasi</label>
              <input
                type="text"
                id="serverName"
                name="serverName"
                value={formData.serverName}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="ownerName">Nama Owner</label>
              <input
                type="text"
                id="ownerName"
                name="ownerName"
                value={formData.ownerName}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="ownerAddress">Alamat Owner</label>
              <input
                type="text"
                id="ownerAddress"
                name="ownerAddress"
                value={formData.ownerAddress}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phoneNumber">Nomor Handphone</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="telegramUsername">Username Telegram</label>
              <input
                type="text"
                id="telegramUsername"
                name="telegramUsername"
                value={formData.telegramUsername}
                onChange={handleInputChange}
                placeholder="Contoh : @yus.com atau t.me/yus.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="ipAddress">Alamat IP</label>
              <input
                type="text"
                id="ipAddress"
                name="ipAddress"
                value={formData.ipAddress}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="jabberId">ID Jabber</label>
              <input
                type="text"
                id="jabberId"
                name="jabberId"
                value={formData.jabberId}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reportUrl">URL Report</label>
              <input
                type="url"
                id="reportUrl"
                name="reportUrl"
                value={formData.reportUrl}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="transactionPin">PIN Transaksi</label>
              <input
                type="password"
                id="transactionPin"
                name="transactionPin"
                value={formData.transactionPin}
                onChange={handleInputChange}
                placeholder="Masukkan PIN Minimal 4 Digit Kombinasi"
                minLength="4"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="ipPassword">IP Password Tanpa Spasi</label>
              <input
                type="password"
                id="ipPassword"
                name="ipPassword"
                value={formData.ipPassword}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-footer">
              <p>Dengan menekan Daftar, maka saya menyetujui seluruh Syarat dan Ketentuan yang ditetapkan oleh yuscom.co.id</p>
              <button type="submit" className="register-btn">
                Daftar Sekarang
              </button>
            </div>
          </form>
        </div>
        
        {message && (
          <div className="message-box">
            <p>{message}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegistrationForm;
