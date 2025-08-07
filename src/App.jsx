import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import RegistrationPage from './pages/RegistrationPage'
import ProductPrice from './pages/ProductPrice'
import AboutPage from './pages/AboutPage'
import './App.css'

function App() {
  useEffect(() => {
    // Import Bootstrap JS for interactive components
    import('bootstrap/dist/js/bootstrap.bundle.min.js').then((bootstrap) => {
      // Initialize Bootstrap components if needed
      console.log('Bootstrap JS loaded successfully');
    }).catch((error) => {
      console.error('Error loading Bootstrap JS:', error);
    });
  }, []);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/products" element={<ProductPrice />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
