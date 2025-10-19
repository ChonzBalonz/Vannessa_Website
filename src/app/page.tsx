'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Services from '@/components/Services';
import About from '@/components/About';
import Location from '@/components/Location';
import Contact from '@/components/Contact';

export default function Home() {
  const [activeSection, setActiveSection] = useState('services');

  const renderContent = () => {
    switch (activeSection) {
      case 'about':
        return <About />;
      case 'services':
        return <Services />;
      case 'location':
        return <Location />;
      case 'contact':
        return <Contact />;
      default:
        return <Services />;
    }
  };

  return (
    <div className="min-h-screen relative">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="relative z-10">
        <div className="fade-in">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}