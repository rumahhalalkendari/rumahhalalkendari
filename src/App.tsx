import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroAndProfile } from './components/HeroAndProfile';
import { ServicesAndProcess } from './components/ServicesAndProcess';
import { DocumentationAndTestimonials } from './components/DocumentationAndTestimonials';
import { FaqAndConsultation } from './components/FaqAndConsultation';
import { WhatsAppModal } from './components/WhatsAppModal';

export default function App() {
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [consultTopic, setConsultTopic] = useState('Pendampingan Sertifikasi Halal');

  const handleOpenConsult = (topic?: string) => {
    setConsultTopic(topic || 'Pendampingan Sertifikasi Halal');
    setConsultModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#1F132B]">
      <Navbar onOpenConsult={handleOpenConsult} />

      <main className="flex-1">
        <HeroAndProfile onOpenConsult={handleOpenConsult} />
        <ServicesAndProcess onOpenConsult={handleOpenConsult} />
        <DocumentationAndTestimonials onOpenConsult={handleOpenConsult} />
        <FaqAndConsultation onOpenConsult={handleOpenConsult} />
      </main>

      <WhatsAppModal
        isOpen={consultModalOpen}
        initialTopic={consultTopic}
        onClose={() => setConsultModalOpen(false)}
      />
    </div>
  );
}
