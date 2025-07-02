import React, { useState } from 'react';
import Contacto from '../components/sections/Contacto';
import { sendContactEmail } from '../services/emailService';
import { trackFormSubmission } from '../utils/analytics';

const ContactoPage: React.FC = () => {
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        telefono: '',
        tipoPlan: '',
        mensaje: ''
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
            // Validar que los campos requeridos estén llenos
            if (!formData.nombre || !formData.email || !formData.tipoPlan || !formData.mensaje) {
                setSubmitMessage('Por favor, completa todos los campos obligatorios.');
                setIsSubmitting(false);
                return;
            }

            // Track form submission attempt
            trackFormSubmission('contact_form', formData.tipoPlan);

            // Enviar email usando el servicio
            const emailSent = await sendContactEmail(formData);

            if (emailSent) {
                setSubmitMessage('¡Gracias por tu mensaje! Te contactaremos pronto a info@dogmacode.com');
                setFormData({ nombre: '', email: '', telefono: '', tipoPlan: '', mensaje: '' });

                // Track successful form submission
                trackFormSubmission('contact_form_success', formData.tipoPlan);
            } else {
                setSubmitMessage('Para activar el envío automático, configura EmailJS siguiendo las instrucciones en EMAILJS_SETUP.md. Mientras tanto, se abrirá tu cliente de email.');
            }
        } catch (error) {
            console.error('Error en el envío:', error);
            setSubmitMessage('Para activar el envío automático, configura EmailJS siguiendo las instrucciones en EMAILJS_SETUP.md. Mientras tanto, se abrirá tu cliente de email.');
        } finally {
            setIsSubmitting(false);
            // Limpiar mensaje después de 8 segundos
            setTimeout(() => setSubmitMessage(''), 8000);
        }
    };

    return (
        <main className="pt-28">
            {/* Elegant Header Section */}
            <section className="relative bg-gradient-to-br from-gray-50 to-white py-20 overflow-hidden">
                {/* Subtle background elements */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 right-20 w-64 h-64 bg-[#24bd89] rounded-full blur-3xl transform rotate-45"></div>
                    <div className="absolute bottom-10 left-10 w-48 h-48 bg-[#2f3240] rounded-full blur-2xl"></div>
                </div>
                
                {/* Elegant geometric pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-0 left-0 w-full h-full" 
                         style={{
                             backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2324bd89' fill-opacity='0.05'%3E%3Cpolygon points='50 0 60 40 100 50 60 60 50 100 40 60 0 50 40 40'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                             backgroundSize: '100px 100px'
                         }}>
                    </div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        {/* Elegant badge */}
                        <div className="inline-flex items-center px-6 py-3 bg-white border border-gray-200 rounded-full text-[#2f3240] text-sm font-medium mb-8 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-2 h-2 bg-[#24bd89] rounded-full mr-3 animate-pulse"></div>
                            Estamos disponibles para tu proyecto
                        </div>

                        {/* Elegant main title */}
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-[#2f3240]">
                            Construyamos algo
                            <span className="block text-[#24bd89] mt-2">extraordinario juntos</span>
                        </h1>

                        {/* Refined subtitle */}
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
                            Transformamos ideas en experiencias digitales únicas. 
                            Cuéntanos tu visión y la haremos realidad con la más alta calidad.
                        </p>

                        {/* Elegant CTA buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                            <a
                                href="#contacto"
                                className="inline-flex items-center px-8 py-4 bg-[#24bd89] text-white font-semibold rounded-lg hover:bg-[#1fa875] hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                            >
                                <i className="fi fi-ss-envelope mr-3"></i>
                                Comenzar conversación
                            </a>
                            <a
                                href="https://wa.me/50212345678"
                                className="inline-flex items-center px-8 py-4 bg-white text-[#2f3240] font-semibold rounded-lg border border-gray-200 hover:border-[#24bd89] hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                            >
                                <i className="fi fi-brands-whatsapp mr-3 text-[#24bd89]"></i>
                                WhatsApp directo
                            </a>
                        </div>

                        {/* Elegant stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                            <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-lg border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="text-3xl font-bold text-[#24bd89] mb-2">&lt; 24h</div>
                                <div className="text-gray-600 font-medium">Tiempo de respuesta</div>
                            </div>
                            <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-lg border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="text-3xl font-bold text-[#24bd89] mb-2">98%</div>
                                <div className="text-gray-600 font-medium">Satisfacción del cliente</div>
                            </div>
                            <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-lg border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="text-3xl font-bold text-[#24bd89] mb-2">150+</div>
                                <div className="text-gray-600 font-medium">Proyectos entregados</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Elegant bottom separator */}
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
            </section>

            {/* Contacto Section */}
            <Contacto
                formData={formData}
                isSubmitting={isSubmitting}
                submitMessage={submitMessage}
                handleInputChange={handleInputChange}
                handleSubmit={handleSubmit}
            />

            {/* Additional Info Section with modern design */}
            <section className="py-20 bg-white relative overflow-hidden">
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#24bd89]/5 to-transparent rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#2f3240]/5 to-transparent rounded-full blur-3xl"></div>
                
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2f3240] mb-4">
                            ¿Por qué elegirnos?
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Trabajamos con los más altos estándares de calidad para garantizar tu éxito
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="group text-center p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#24bd89]/20 transform hover:-translate-y-2">
                            <div className="w-20 h-20 bg-gradient-to-br from-[#24bd89] to-[#1fa875] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                <i className="fi fi-ss-clock text-white text-3xl"></i>
                            </div>
                            <h3 className="text-2xl font-bold text-[#2f3240] mb-4">Respuesta Rápida</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Respondemos a todos los mensajes en menos de 24 horas, 
                                porque entendemos que tu tiempo es valioso
                            </p>
                        </div>

                        <div className="group text-center p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#24bd89]/20 transform hover:-translate-y-2">
                            <div className="w-20 h-20 bg-gradient-to-br from-[#24bd89] to-[#1fa875] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                <i className="fi fi-ss-users text-white text-3xl"></i>
                            </div>
                            <h3 className="text-2xl font-bold text-[#2f3240] mb-4">Consulta Gratuita</h3>
                            <p className="text-gray-600 leading-relaxed">
                                La primera consulta sobre tu proyecto es completamente gratuita.
                                Analizamos tus necesidades sin compromiso
                            </p>
                        </div>

                        <div className="group text-center p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#24bd89]/20 transform hover:-translate-y-2">
                            <div className="w-20 h-20 bg-gradient-to-br from-[#24bd89] to-[#1fa875] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                <i className="fi fi-ss-rocket text-white text-3xl"></i>
                            </div>
                            <h3 className="text-2xl font-bold text-[#2f3240] mb-4">Inicio Inmediato</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Podemos comenzar a trabajar en tu proyecto en menos de 48 horas.
                                Agilidad sin comprometer la calidad
                            </p>
                        </div>
                    </div>
                </div>
            </section>

           
        </main>
    );
};

export default ContactoPage;
