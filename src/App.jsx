import { useState, useCallback, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutStrip from './components/AboutStrip';
import About from './components/About';
import Products from './components/Products';
import Ritual from './components/Ritual';
import Testimonials from './components/Testimonials';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import Toast from './components/Toast';

export default function App() {
  const [toastMessage, setToastMessage] = useState('Added to bag ✦');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg = 'Added to bag ✦') => {
    setToastMessage(msg);
    setToastVisible(true);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastVisible(false), 2800);
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <AboutStrip />
      <About />
      <Products onAddToCart={showToast} />
      <Ritual />
      <Testimonials />
      <CtaBanner />
      <Footer onSubscribe={showToast} />
      <Toast message={toastMessage} visible={toastVisible} />
    </>
  );
}
