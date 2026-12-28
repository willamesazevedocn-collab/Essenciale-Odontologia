/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { About } from './components/About';
import { ClinicEditorModal } from './components/ClinicEditorModal';
import { ClinicGallery } from './components/ClinicGallery';
import { ContactLocation } from './components/ContactLocation';
import { Differentials } from './components/Differentials';
import { Faq } from './components/Faq';
import { FirstVisitGuide } from './components/FirstVisitGuide';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PracticalInfo } from './components/PracticalInfo';
import { Reviews } from './components/Reviews';
import { Treatments } from './components/Treatments';
import { ClinicProvider } from './context/ClinicContext';

export default function App() {
  return (
    <ClinicProvider>
      <div className="min-h-screen bg-[#FDFCFA] text-[#242B2A]">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#2A6B66] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Pular para o conteúdo principal
        </a>

        <Header />

        <main id="conteudo-principal">
          <Hero />
          <About />
          <Treatments />
          <FirstVisitGuide />
          <Differentials />
          <ClinicGallery />
          <Reviews />
          <Faq />
          <PracticalInfo />
          <ContactLocation />
        </main>

        <Footer />
        <FloatingWhatsApp />
        <ClinicEditorModal />
      </div>
    </ClinicProvider>
  );
}
