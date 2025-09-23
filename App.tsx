
import React, { useState } from 'react';
import Cover from './components/Cover';
import Header from './components/Header';
import ApplicationFormModal from './components/ApplicationFormModal';
import { LanguageProvider } from './i18n/LanguageContext';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <LanguageProvider>
      <div className="bg-black text-white min-h-screen antialiased relative">
        <Header onApplyClick={openModal} />
        <main>
          <Cover onApplyClick={openModal} />
        </main>
        <ApplicationFormModal isOpen={isModalOpen} onClose={closeModal} />
      </div>
    </LanguageProvider>
  );
};

export default App;