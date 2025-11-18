
import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PromoVideo } from './components/PromoVideo';
import { About } from './components/About';
import { Programs } from './components/Programs';
import { Donation } from './components/Donation';
import { Contact } from './components/Contact';
import { Location } from './components/Location';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <PromoVideo />
        <Contact />
        <Programs />
        <Donation />
        <About />
        <Location />
      </main>
      <Footer />
    </div>
  );
}

export default App;
