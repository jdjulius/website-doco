import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import components
import Navigation from './components/sections/Navigation';
import Footer from './components/sections/Footer';
import WhatsAppButton from './components/sections/WhatsAppButton';

// Import pages
import Home from './pages/Home';
import NosotrosPage from './pages/NosotrosPage';
import TecnologiaPage from './pages/TecnologiaPage';
import PortafolioPage from './pages/PortafolioPage';
import PlanesPage from './pages/PlanesPage';
import ContactoPage from './pages/ContactoPage';
import EmprendedoresPage from './pages/EmprendedoresPage';
import SoportePage from './pages/SoportePage';
import TerminosPage from './pages/TerminosPage';
import PrivacidadPage from './pages/PrivacidadPage';
import CookiesPage from './pages/CookiesPage';

// Import email service
import { sendContactEmail, validateContactForm } from './services/emailService';

// Import analytics
import { initGA, trackPageView, trackFormSubmission } from './utils/analytics';

function App() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    tipoPlan: '',
    mensaje: ''
  });

  // Initialize Google Analytics
  useEffect(() => {
    initGA();
    trackPageView(window.location.pathname, 'DogmaCode - Desarrollo Web Profesional');
  }, []);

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
    setSubmitMessage('');

    try {
      // Validar formulario
      const validation = validateContactForm(formData);
      if (!validation.isValid) {
        setSubmitMessage(`❌ ${validation.errors.join(', ')}`);
        setIsSubmitting(false);
        return;
      }

      // Track form submission attempt
      trackFormSubmission('contact_form', formData.tipoPlan);

      // Enviar email usando el servicio
      const emailSent = await sendContactEmail(formData);

      if (emailSent) {
        setSubmitMessage('¡Excelente! Tu mensaje ha sido enviado correctamente a info@dogmacode.com. Nos pondremos en contacto contigo pronto.');
        setFormData({ nombre: '', email: '', telefono: '', tipoPlan: '', mensaje: '' });

        // Track successful form submission
        trackFormSubmission('contact_form_success', formData.tipoPlan);
      } else {
        setSubmitMessage('⚠️ Para activar el envío automático, configura EmailJS o Formspree siguiendo las instrucciones en los archivos EMAILJS_SETUP.md o FORMSPREE_SETUP.md. Por ahora se abrirá tu cliente de email.');
      }
    } catch (error) {
      console.error('Error en el envío:', error);
      setSubmitMessage('⚠️ Para activar el envío automático, configura EmailJS o Formspree siguiendo las instrucciones en los archivos EMAILJS_SETUP.md o FORMSPREE_SETUP.md. Por ahora se abrirá tu cliente de email.');
    } finally {
      setIsSubmitting(false);
      // Limpiar mensaje después de 8 segundos
      setTimeout(() => setSubmitMessage(''), 8000);
    }
  }; return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <Routes>
          <Route
            path="/"
            element={
              <Home
                formData={formData}
                isSubmitting={isSubmitting}
                submitMessage={submitMessage}
                handlePlanSelection={handlePlanSelection}
                handleFormSubmit={handleSubmit}
                handleInputChange={handleInputChange}
              />
            }
          />
          <Route path="/nosotros" element={<NosotrosPage />} />
          <Route path="/tecnologia" element={<TecnologiaPage />} />
          <Route path="/portafolio" element={<PortafolioPage />} />
          <Route path="/planes" element={<PlanesPage />} />
          <Route path="/emprendedores" element={<EmprendedoresPage />} />
          <Route path="/soporte" element={<SoportePage />} />
          <Route path="/contacto" element={<ContactoPage />} />
          <Route path="/terminos" element={<TerminosPage />} />
          <Route path="/privacidad" element={<PrivacidadPage />} />
          <Route path="/cookies" element={<CookiesPage />} />
        </Routes>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}

export default App;
