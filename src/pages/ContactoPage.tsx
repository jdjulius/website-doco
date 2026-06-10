import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Contacto from '../components/sections/Contacto';
import ContactoBanner from '../components/sections/ContactoBanner';
import { sendContactEmail, validateContactForm } from '../services/emailService';
import { trackFormSubmission } from '../utils/analytics';

const ContactoPage: React.FC = () => {
    const location = useLocation();
    const selectedPlan = location.state?.selectedPlan || '';

    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        telefono: '',
        tipoPlan: selectedPlan,
        mensaje: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');

    // Scroll to top when component mounts and update tipoPlan if selectedPlan changes
    useEffect(() => {
        window.scrollTo(0, 0);
        if (selectedPlan) {
            setFormData(prev => ({
                ...prev,
                tipoPlan: selectedPlan
            }));
            // Si viene de un plan preseleccionado, hacer scroll a la sección de contacto
            setTimeout(() => {
                const contactoSection = document.getElementById('contacto');
                if (contactoSection) {
                    contactoSection.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        }
    }, [selectedPlan]);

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
                setSubmitMessage('Recibimos tu mensaje. En menos de 24 horas un miembro del equipo se pondrá en contacto contigo para hablar sobre tu proyecto.');
                setFormData({ nombre: '', email: '', telefono: '', tipoPlan: selectedPlan, mensaje: '' });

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
    };

    return (
        <main className="pt-20">
            {/* Contact Banner */}
            <ContactoBanner />

            {/* Contacto Section */}
            <Contacto
                formData={formData}
                isSubmitting={isSubmitting}
                submitMessage={submitMessage}
                handleInputChange={handleInputChange}
                handleSubmit={handleSubmit}
            />



        </main>
    );
};

export default ContactoPage;
