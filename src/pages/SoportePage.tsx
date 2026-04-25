import React, { useEffect, useState, useRef } from 'react';
import { trackPageView } from '../utils/analytics';

const SoportePage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('centro-ayuda');
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        trackPageView('/soporte', 'DogmaCode - Centro de Soporte');
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const handleWhatsAppSupport = () => {
        const whatsappNumber = '50247507745'; // Número actualizado de Guatemala
        const message = encodeURIComponent('¡Hola! Necesito ayuda con soporte técnico.');
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
        window.open(whatsappUrl, '_blank');
    };

    const supportCategories = [
        {
            id: 'centro-ayuda',
            title: 'Centro de Ayuda',
            icon: '🏠',
            description: 'Encuentra respuestas rápidas a las preguntas más comunes'
        }
    ];

    const faqItems = [
        {
            question: "¿Cómo puedo actualizar el contenido de mi sitio web?",
            answer: "Si tienes un panel de administración (Plan Medio+), puedes acceder con tus credenciales y editar el contenido directamente. Si tienes Plan Básico, contáctanos para hacer los cambios."
        },
        {
            question: "Mi sitio web está caído, ¿qué hago?",
            answer: "Primero verifica tu conexión a internet. Si el problema persiste, contacta inmediatamente nuestro soporte de emergencia por WhatsApp o crea un ticket de alta prioridad."
        },
        {
            question: "¿Cómo configuro mi correo empresarial?",
            answer: "Te enviaremos las configuraciones SMTP por email. También incluimos un tutorial paso a paso y podemos hacer la configuración por ti si lo necesitas."
        },
        {
            question: "¿Puedo hacer cambios al diseño después de la entrega?",
            answer: "Sí, ofrecemos 2 rondas de ajustes menores gratuitos en los primeros 30 días. Cambios mayores tienen costo adicional según complejidad."
        },
        {
            question: "¿Cómo renuevo mi hosting gratuito?",
            answer: "Te contactamos 30 días antes del vencimiento."
        }
    ];

    return (
        <div className="min-h-screen bg-[#f2f2f2]">
            {/* Hero Banner */}
            <section ref={sectionRef} className="relative py-32 bg-[#0b170b] overflow-hidden">
                {/* Efectos de fondo */}
                <div className="absolute inset-0">
                    {/* Símbolos de soporte */}
                    <div className="absolute inset-0 opacity-20">
                        {[...Array(25)].map((_, i) => (
                            <div
                                key={i}
                                className="absolute text-[#25a86b] text-xs animate-pulse"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 100}%`,
                                    animationDelay: `${Math.random() * 3}s`,
                                    animationDuration: `${2 + Math.random() * 2}s`
                                }}
                            >
                                {(() => { const s = ['🔧', '⚙️', '🛠️', '📞', '💬', '🎫', '📚', '🏠']; return s[Math.floor(Math.random() * s.length)]; })()}
                            </div>
                        ))}
                    </div>
                    
                    {/* Círculos decorativos */}
                    <div className="absolute top-20 left-10 w-96 h-96 bg-[#25a86b]/5 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#25a86b]/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        {/* Badge */}
                       

                        {/* Título principal */}
                        <h1 className={`text-6xl md:text-7xl lg:text-8xl font-bold mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '0.2s' }}>
                            <span className="text-white">Centro de</span>
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25a86b] to-[#1a8a54]">
                                Soporte
                            </span>
                        </h1>

                        {/* Descripción */}
                        <p className={`text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '0.4s' }}>
                            Estamos aquí para ayudarte en cada paso. Encuentra respuestas rápidas, reporta problemas o 
                            <span className="text-[#25a86b] font-semibold"> conecta directamente con nuestro equipo</span> de expertos.
                        </p>
                       
                    </div>
                </div>
            </section>

            {/* Categorías de Soporte */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="text-[#2f3240]">¿Cómo podemos</span>
                            <span className="block text-[#25a86b]">ayudarte?</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Elige la opción que mejor se adapte a tu necesidad
                        </p>
                    </div>

                    {/* Tabs de categorías */}
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        {supportCategories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveTab(category.id)}
                                className={`flex items-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                                    activeTab === category.id
                                        ? 'bg-[#25a86b] text-white shadow-lg scale-105'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                <span className="mr-2 text-lg">{category.icon}</span>
                                {category.title}
                            </button>
                        ))}
                    </div>

                    {/* Contenido de tabs */}
                    <div className="max-w-4xl mx-auto">
                        {activeTab === 'centro-ayuda' && (
                            <div className="bg-gray-50 rounded-2xl p-8">
                                <h3 className="text-2xl font-bold text-[#2f3240] mb-6 text-center">
                                    Preguntas Frecuentes
                                </h3>
                                <div className="space-y-4">
                                    {faqItems.map((faq, index) => (
                                        <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                                            <h4 className="font-semibold text-[#2f3240] mb-3">{faq.question}</h4>
                                            <p className="text-gray-600">{faq.answer}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                       
                    </div>
                </div>
            </section>

            {/* Contacto de Emergencia */}
            <section className="py-16 bg-gradient-to-r from-[#25a86b] to-[#1a8a54]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        ¿Tienes una emergencia?
                    </h2>
                    <p className="text-lg text-white/90 mb-8">
                        Para problemas críticos que requieren atención inmediata, contáctanos directamente
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={handleWhatsAppSupport}
                            className="bg-white text-[#25a86b] hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition-colors duration-300 inline-flex items-center justify-center"
                        >
                            <span className="mr-2">🚨</span>
                            WhatsApp Emergencia
                        </button>
                        <a
                            href="mailto:soporte@dogmacode.com"
                            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#25a86b] font-semibold px-8 py-3 rounded-lg transition-all duration-300 inline-flex items-center justify-center"
                        >
                            <span className="mr-2">📧</span>
                            Email Urgente
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SoportePage;
