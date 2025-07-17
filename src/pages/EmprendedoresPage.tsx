import React, { useState } from 'react';
import { sendContactEmail, validateContactForm } from '../services/emailService';
import { trackFormSubmission } from '../utils/analytics';
import HeroBannerEmprendedores from '../components/sections/HeroBannerEmprendedores';
import PlanEmprendedores from '../components/sections/PlanEmprendedores';
import BeneficiosEmprendedores from '../components/sections/BeneficiosEmprendedores';
import TestimoniosEmprendedores from '../components/sections/TestimoniosEmprendedores';
import ContactoEmprendedores from '../components/sections/Contacto';

const EmprendedoresPage: React.FC = () => {
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        telefono: '',
        empresa: '',
        sector: '',
        mensaje: '',
        tipoPlan: 'Plan Emprendedor'
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');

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
            trackFormSubmission('emprendedor_form', formData.tipoPlan);

            // Enviar email usando el servicio
            const emailSent = await sendContactEmail(formData);

            if (emailSent) {
                setSubmitMessage('¡Excelente! Tu solicitud ha sido enviada correctamente. Nos pondremos en contacto contigo pronto para agendar tu consulta gratuita.');
                setFormData({
                    nombre: '',
                    email: '',
                    telefono: '',
                    empresa: '',
                    sector: '',
                    mensaje: '',
                    tipoPlan: 'Plan Emprendedor'
                });

                // Track successful form submission
                trackFormSubmission('emprendedor_form_success', formData.tipoPlan);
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
        <div className="min-h-screen bg-gray-50">
            <HeroBannerEmprendedores />
            <PlanEmprendedores />
            <BeneficiosEmprendedores />
            <TestimoniosEmprendedores />
            <ContactoEmprendedores 
                formData={formData}
                isSubmitting={isSubmitting}
                submitMessage={submitMessage}
                handleInputChange={handleInputChange}
                handleSubmit={handleSubmit}
            />
        </div>
    );
};

export default EmprendedoresPage;
