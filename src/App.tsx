import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QualificationGrid } from './components/QualificationGrid';
import { ProcessSteps } from './components/ProcessSteps';
import { LeadMagnet } from './components/LeadMagnet';
import { PostSubmission } from './components/PostSubmission';
import { Footer } from './components/Footer';
import { AuditRequestForm } from './components/AuditRequestForm';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-navy-900">
      <Navbar onOpenModal={() => setIsModalOpen(true)} />
      <Hero onOpenModal={() => setIsModalOpen(true)} />
      <QualificationGrid />
      <ProcessSteps />
      <LeadMagnet onOpenModal={() => setIsModalOpen(true)} />
      <PostSubmission />
      <Footer />
      <AuditRequestForm isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

export default App;
