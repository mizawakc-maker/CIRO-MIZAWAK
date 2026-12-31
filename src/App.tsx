/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TimelineSection } from './components/TimelineSection';
import { AchievementsSection } from './components/AchievementsSection';
import { Project2027Section } from './components/Project2027Section';
import { SponsorshipSection } from './components/SponsorshipSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { DossierModal } from './components/DossierModal';
import { AdminPanelModal } from './components/AdminPanelModal';
import { PILOT_PROFILE } from './data/pilotData';

export default function App() {
  const [selectedTierForContact, setSelectedTierForContact] = useState<string>('Sponsor Principal');
  const [isDossierOpen, setIsDossierOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [refreshCounter, setRefreshCounter] = useState(0);

  const handleSelectTier = (tierName: string) => {
    setSelectedTierForContact(tierName);
  };

  const handleDataUpdated = () => {
    setRefreshCounter(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#08090C] text-neutral-100 flex flex-col selection:bg-red-600 selection:text-white">
      {/* Structured SEO Schema for Sports Athlete & Commercial Sponsorship */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": PILOT_PROFILE.name,
            "jobTitle": "Piloto de Karting Entrerriano",
            "description": "Piloto oficial de karting en categoría Junior A del Karting Entrerriano, oriundo de Paraná, Entre Ríos.",
            "nationality": "Argentina",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Paraná",
              "addressRegion": "Entre Ríos",
              "addressCountry": "AR"
            },
            "sameAs": [
              PILOT_PROFILE.instagramUrl
            ]
          })
        }}
      />

      {/* Navigation Bar */}
      <Navbar 
        onOpenSponsorModal={() => setIsDossierOpen(true)}
        onOpenAdminDashboard={() => setIsAdminOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* SECCIÓN 1: Portada Principal (HERO) */}
        <HeroSection />

        {/* SECCIÓN 2: Conocé a Ciro */}
        <AboutSection />

        {/* SECCIÓN 3: Trayectoria Deportiva */}
        <TimelineSection />

        {/* SECCIÓN 4: Principales Logros */}
        <AchievementsSection />

        {/* SECCIÓN 5: Proyecto Deportivo 2027 */}
        <Project2027Section />

        {/* SECCIÓN 6: Convertite en Sponsor (Commercial core) */}
        <SponsorshipSection 
          onSelectTier={handleSelectTier} 
          onOpenDossierModal={() => setIsDossierOpen(true)}
          refreshTrigger={refreshCounter}
        />

        {/* SECCIÓN 7: Galería de Fotos */}
        <GallerySection 
          refreshTrigger={refreshCounter}
        />

        {/* SECCIÓN 8: Contacto */}
        <ContactSection 
          selectedTierFromSponsors={selectedTierForContact}
        />
      </main>

      {/* Official Footer */}
      <Footer 
        onOpenAdminDashboard={() => setIsAdminOpen(true)}
      />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Printable Digital Sponsorship Dossier Modal */}
      <DossierModal
        isOpen={isDossierOpen}
        onClose={() => setIsDossierOpen(false)}
      />

      {/* Private Team Admin Panel (Cotizaciones, Disponibilidad de Karting, Galería, Solicitudes & Sincronización) */}
      <AdminPanelModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onDataUpdated={handleDataUpdated}
      />
    </div>
  );
}
