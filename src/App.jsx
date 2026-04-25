import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Access from './components/Access';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 scroll-smooth">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Access />
      <Contact />
      <footer className="bg-slate-900 text-white py-10 text-center">
        <div className="container mx-auto px-4">
          <p className="font-bold text-lg mb-2">伊藤税理士事務所</p>
          <p className="text-sm text-slate-400">〒121-0055 東京都足立区加平3丁目4-1 ベルクス足立加平店3F</p>
          <p className="mt-6 text-xs text-slate-500">&copy; 2026 Ito Tax Accountant Office. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;