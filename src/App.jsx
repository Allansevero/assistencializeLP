import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Features from './components/Features';
import Benefits from './components/Benefits';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import DownloadPage from './pages/DownloadPage';

function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#272a2e] antialiased selection:bg-[#066dfe] selection:text-white">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Features />
        <Benefits />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/download" element={<DownloadPage />} />
    </Routes>
  );
}

export default App;
