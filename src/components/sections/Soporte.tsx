import React, { useState, useRef, useEffect } from 'react';

interface SoporteProps {
    variant?: 'full' | 'compact';
    showTitle?: boolean;
}

const Soporte: React.FC<SoporteProps> = ({ 
    variant = 'full', 
    showTitle = true 
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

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

    const supportOptions = [
        {
            title: 'Chat en Vivo',
            description: 'Conecta instantáneamente con nuestro equipo',
            icon: '💬',
            action: handleWhatsAppSupport,
            buttonText: 'Abrir WhatsApp',
            bgColor: 'bg-[#25D366]',
            hoverColor: 'hover:bg-[#20BC5A]'
        },
        {
            title: 'Email de Soporte',
            description: 'Envía tu consulta detallada',
            icon: '📧',
            action: () => window.location.href = 'mailto:soporte@dogmacode.com',
            buttonText: 'Enviar Email',
            bgColor: 'bg-[#25a86b]',
            hoverColor: 'hover:bg-[#1a8a54]'
        },
        {
            title: 'Centro de Ayuda',
            description: 'Encuentra respuestas rápidas',
            icon: '🏠',
            action: () => window.location.href = '/soporte',
            buttonText: 'Ver FAQ',
            bgColor: 'bg-[#2f3240]',
            hoverColor: 'hover:bg-[#1a1f2e]'
        }
    ];

    if (variant === 'compact') {
        return (
            <section ref={sectionRef} className="py-12 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {showTitle && (
                        <div className={`text-center mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2f3240] mb-2">
                                ¿Necesitas ayuda?
                            </h2>
                            <p className="text-gray-600">
                                Nuestro equipo está aquí para apoyarte
                            </p>
                        </div>
                    )}
                    
                    <div className={`grid md:grid-cols-3 gap-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        {supportOptions.map((option, index) => (
                            <div 
                                key={option.title}
                                className="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-all duration-300 hover:scale-105"
                                style={{ transitionDelay: `${index * 0.1}s` }}
                            >
                                <div className="text-3xl mb-3">{option.icon}</div>
                                <h3 className="font-semibold text-[#2f3240] mb-2">{option.title}</h3>
                                <p className="text-gray-600 text-sm mb-4">{option.description}</p>
                                <button
                                    onClick={option.action}
                                    className={`w-full ${option.bgColor} ${option.hoverColor} text-white py-2 px-4 rounded-lg font-medium transition-colors duration-300`}
                                >
                                    {option.buttonText}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section ref={sectionRef} className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {showTitle && (
                    <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Estamos aquí para ayudarte en cada paso de tu proyecto web
                        </p>
                        <div className="w-24 h-1 bg-[#25a86b] mx-auto mt-6 rounded-full"></div>
                    </div>
                )}

                <div className={`grid md:grid-cols-3 gap-8 mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '0.2s' }}>
                    {supportOptions.map((option, index) => (
                        <div 
                            key={option.title}
                            className="group bg-gradient-to-br from-white to-gray-50/50 backdrop-blur-lg border border-gray-200/60 rounded-2xl p-8 hover:border-[#25a86b]/50 transition-all duration-500 hover:scale-105 hover:-translate-y-4 shadow-lg hover:shadow-2xl hover:shadow-[#25a86b]/10"
                            style={{ transitionDelay: `${index * 0.1}s` }}
                        >
                            <div className="text-center">
                                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                                    {option.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-[#2f3240] mb-4 group-hover:text-[#25a86b] transition-colors duration-300">
                                    {option.title}
                                </h3>
                                <p className="text-gray-600 mb-8 leading-relaxed">
                                    {option.description}
                                </p>
                                <button
                                    onClick={option.action}
                                    className={`w-full ${option.bgColor} ${option.hoverColor} text-white py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl transform hover:-translate-y-1`}
                                >
                                    {option.buttonText}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Stats de soporte */}
                <div className={`bg-gradient-to-r from-[#25a86b]/5 to-[#1a8a54]/5 rounded-2xl p-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '0.4s' }}>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {[
                            { number: '24/7', label: 'Disponibilidad', icon: '🕐' },
                            { number: '<2h', label: 'Tiempo Respuesta', icon: '⚡' },
                            { number: '99.5%', label: 'Satisfacción', icon: '⭐' },
                            { number: '500+', label: 'Casos Resueltos', icon: '✅' }
                        ].map((stat, index) => (
                            <div key={stat.label} className="group">
                                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">
                                    {stat.icon}
                                </div>
                                <div className="text-2xl md:text-3xl font-bold text-[#25a86b] mb-1 group-hover:scale-110 transition-transform duration-300">
                                    {stat.number}
                                </div>
                                <div className="text-sm text-gray-600 font-medium">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Soporte;
