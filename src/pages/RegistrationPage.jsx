import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../css/RegistrationPage.css';

const RegistrationPage = () => {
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

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Backend API configuration
  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5174';

  // Function to send data to backend server
  const sendToBackend = async (data) => {
    try {
      console.log('Sending data to backend:', `${API_BASE_URL}/api/register`);
      
      const response = await fetch(`${API_BASE_URL}/api/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      });

      // Check if response is ok first
      if (!response.ok) {
        // Try to get error message from response
        let errorMessage = `Server error: ${response.status}`;
        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorData.message || errorMessage;
        } catch (jsonError) {
          // If JSON parsing fails, use the status text
          errorMessage = response.statusText || errorMessage;
        }
        throw new Error(errorMessage);
      }

      // Check if response has content
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Server tidak mengembalikan response JSON yang valid');
      }

      const result = await response.json();
      return result;
      
    } catch (error) {
      console.error('Backend connection error:', error);
      
      // Handle network errors
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Tidak dapat terhubung ke server. Pastikan backend server berjalan di http://localhost:5174');
      }
      
      // Handle JSON parsing errors
      if (error.name === 'SyntaxError' && error.message.includes('JSON')) {
        throw new Error('Server mengembalikan response yang tidak valid. Mohon hubungi admin.');
      }
      
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validasi form (kode Anda sudah bagus, tidak perlu diubah)
      if (!formData.serverName || !formData.ownerName || !formData.phoneNumber) {
        alert('Mohon lengkapi semua field yang wajib diisi!');
        setIsSubmitting(false);
        return;
      }
      if (formData.transactionPin.length < 4) {
        alert('PIN Transaksi minimal 4 digit!');
        setIsSubmitting(false);
        return;
      }

      // Kirim ke backend (fungsi yang sudah dimodifikasi)
      await sendToBackend(formData);
      
      alert('✅ Pendaftaran berhasil dikirim!\n\nData Anda telah diterima dan akan diverifikasi dalam 1x24 jam. Tim kami akan menghubungi Anda melalui Telegram.');
      
      // Reset form
      setFormData({
        serverName: '', ownerName: '', ownerAddress: '', phoneNumber: '',
        telegramUsername: '', ipAddress: '', jabberId: '', reportUrl: '',
        transactionPin: '', ipPassword: ''
      });

    } catch (error) {
      console.error('Error submitting form:', error);
      alert(`❌ Terjadi kesalahan saat mengirim data:\n\n${error.message}\n\nMohon coba lagi atau hubungi admin jika masalah berlanjut.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    // Bagian return (JSX) tidak perlu diubah
    <div>
      <Header />
      <div className="registration-page">
        <div className="registration-container">
          <div className="registration-header">
            <h1>Pendaftaran YuserKu</h1>
          </div>
          <div className="registration-content">
            {/* ... (Panduan dan formulir) ... */}
            <div className="registration-guide">
              <h3>Panduan</h3>
              <ul>
                <li>
                  <span className="check-icon">✓</span>
                  <span>Sebelum menekan tombol "Daftar Sekarang" pastikan data yang kamu masukan sudah benar.</span>
                </li>
                <li>
                  <span className="check-icon">✓</span>
                  <span>Jika kamu memiliki kendala dalam proses ini, kamu bisa Hubungi Operator</span>
                </li>
                <li>
                  <span className="check-icon">✓</span>
                  <span>Kami akan verifikasi datamu paling lambat 1 x 24 jam</span>
                </li>
              </ul>
            </div>
            <div className="registration-form-container">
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
                {/* ... (field form lainnya) ... */}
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
                <div className="form-disclaimer">
                  <p>Dengan menekan Daftar, maka saya menyetujui seluruh Syarat dan Ketentuan yang ditetapkan oleh toplink</p>
                </div>
                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? 'Mengirim...' : 'Daftar Sekarang'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default RegistrationPage;