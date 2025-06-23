import type React from 'react';
import { useState } from 'react';

// Import components
import Navigation from './components/sections/Navigation';
import HeroSection from './components/sections/HeroSection';
import SobreNosotros from './components/sections/SobreNosotros';
import PorQueTrabajarConNosotros from './components/sections/PorQueTrabajarConNosotros';
import NuestroProceso from './components/sections/NuestroProceso';
import Partners from './components/sections/Partners';
import Tecnologias from './components/sections/TecnologiasNew';
import Servicios from './components/sections/Servicios';
import Planes from './components/sections/Planes';
import Portafolio from './components/sections/Portafolio';
import Contacto from './components/sections/Contacto';
import Footer from './components/sections/Footer';
import WhatsAppButton from './components/sections/WhatsAppButton';

function App() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    tipoPlan: '',
    mensaje: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Función para seleccionar plan y navegar al formulario
  const handlePlanSelection = (planName: string) => {
    setFormData(prev => ({
      ...prev,
      tipoPlan: planName
    }));

    // Navegar a la sección de contacto
    setTimeout(() => {
      const contactSection = document.getElementById('contacto');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simular envío del formulario
    setTimeout(() => {
      setSubmitMessage('¡Gracias por tu mensaje! Te contactaremos pronto.');
      setFormData({ nombre: '', email: '', telefono: '', tipoPlan: '', mensaje: '' });
      setIsSubmitting(false);

      // Limpiar mensaje después de 5 segundos
      setTimeout(() => setSubmitMessage(''), 5000);
    }, 1000);
  }; return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <HeroSection />
      {/* <SobreNosotros /> */}
      <PorQueTrabajarConNosotros />
      <NuestroProceso />
      <Servicios />

      <Planes handlePlanSelection={handlePlanSelection} />

      <Tecnologias />
      <Partners />
      <Portafolio />
      <Contacto
        formData={formData}
        isSubmitting={isSubmitting}
        submitMessage={submitMessage}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
      />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
