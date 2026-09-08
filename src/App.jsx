import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingPetals from './components/FloatingPetals';
import Home from './pages/Home';
import Products from './pages/Products';
import Contact from './pages/Contact';
import { useParallaxScroll } from './hooks/useParallax';
import './App.css';

// Scroll to top component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Scroll progress bar component
const ScrollProgressBar = () => {
  const { progress } = useParallaxScroll();
  return (
    <div 
      className="scroll-progress-indicator" 
      style={{ width: `${progress}%` }}
      aria-hidden="true"
    />
  );
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <ScrollProgressBar />
      <FloatingPetals count={32} />
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
