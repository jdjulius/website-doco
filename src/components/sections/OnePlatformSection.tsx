import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView } from '../../utils/analytics';

const OnePlatformSection: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [activeIcon, setActiveIcon] = useState<number | null>(null);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('one_platform');
                }
            },
            {
                threshold: 0.2,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    // Iconos del círculo con sus posiciones
    const circleIcons = [
        { 
            id: 0, 
            icon: "⚠️", 
            title: "Brand Protection",
            subtitle: "Misrepresentation",
            color: "#ef4444",
            position: { top: "15%", right: "25%" }
        },
        { 
            id: 1, 
            icon: "❓", 
            title: "Unknown Source",
            subtitle: "Third-Party Marketer",
            color: "#f97316",
            position: { top: "25%", right: "15%" }
        },
        { 
            id: 2, 
            icon: "📱", 
            title: "Mobile Compliance",
            subtitle: "App Monitoring",
            color: "#3b82f6",
            position: { bottom: "35%", right: "10%" }
        },
        { 
            id: 3, 
            icon: "💬", 
            title: "Communication",
            subtitle: "Multi-Channel",
            color: "#06b6d4",
            position: { bottom: "25%", right: "20%" }
        },
        { 
            id: 4, 
            icon: "📧", 
            title: "Email Marketing",
            subtitle: "Campaign Monitoring",
            color: "#0ea5e9",
            position: { bottom: "15%", left: "35%" }
        },
        { 
            id: 5, 
            icon: "⚠️", 
            title: "Regulatory Compliance",
            subtitle: "Unknown Violations",
            color: "#ef4444",
            position: { bottom: "25%", left: "25%" }
        },
        { 
            id: 6, 
            icon: "🔍", 
            title: "Investigation Tools",
            subtitle: "Deep Analysis",
            color: "#64748b",
            position: { top: "40%", left: "15%" }
        }
    ];

    return (
        <section id="one-platform" ref={sectionRef} className="relative py-24 bg-gradient-to-br from-[#f0fdf4] via-[#ffffff] to-[#f0fdf4] overflow-hidden">
            {/* Bordes laterales decorativos */}
            <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-transparent via-[#10b981]/50 to-transparent"></div>
            <div className="absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-transparent via-[#10b981]/50 to-transparent"></div>
            
            {/* Bordes laterales más anchos con gradiente */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#10b981]/5 to-transparent pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#10b981]/5 to-transparent pointer-events-none"></div>
            
            {/* Efectos de fondo */}
            <div className="absolute inset-0">
                {/* Círculos decorativos */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-[#10b981]/5 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#059669]/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
                
                {/* Líneas sutiles */}
                <div className="absolute inset-0 opacity-10">
                    <div className="w-full h-full" style={{
                        backgroundImage: 'radial-gradient(circle at 50% 50%, #10b981 1px, transparent 1px)',
                        backgroundSize: '100px 100px'
                    }}></div>
                </div>
            </div>

            <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
                {/* Contenedor interno con bordes adicionales */}
                <div className="relative">
                    {/* Bordes internos sutiles */}
                    <div className="absolute inset-y-0 -left-4 w-px bg-gradient-to-b from-transparent via-[#10b981]/20 to-transparent"></div>
                    <div className="absolute inset-y-0 -right-4 w-px bg-gradient-to-b from-transparent via-[#10b981]/20 to-transparent"></div>
                {/* Header superior */}
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <div className="inline-block mb-6">
                        <span className="bg-[#10b981]/10 text-[#10b981] px-4 py-2 rounded-full text-sm font-medium border border-[#10b981]/20">
                            All-in-One Platform
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight text-[#059669]">
                        One Platform, One Process, One Truth.
                    </h2>
                    <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                        DogmaCode enables compliance teams to identify and address compliance risk through our{' '}
                        <a href="#" className="text-[#10b981] underline hover:text-[#059669] transition-colors">end-to-end solution</a>{' '}
                        from marketing material review to remediation.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Columna izquierda - Contenido */}
                    <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '300ms'}}>
                        <h3 className="text-3xl font-bold text-[#059669] mb-6">
                            Compliance Everywhere
                        </h3>
                        
                        <div className="space-y-6 text-gray-600 leading-relaxed">
                            <p>
                                DogmaCode delivers a unified platform for compliance oversight across any channel. From automated review and scoring of marketing materials before publishing with{' '}
                                <a href="#" className="text-[#10b981] underline hover:text-[#059669] transition-colors">Document Review</a>{' '}
                                through continuous, intelligent discovery and monitoring across{' '}
                                <a href="#" className="text-[#10b981] underline hover:text-[#059669] transition-colors">Web</a>,{' '}
                                <a href="#" className="text-[#10b981] underline hover:text-[#059669] transition-colors">Social</a>,{' '}
                                <a href="#" className="text-[#10b981] underline hover:text-[#059669] transition-colors">Email</a>,{' '}
                                <a href="#" className="text-[#10b981] underline hover:text-[#059669] transition-colors">Call</a> and{' '}
                                <a href="#" className="text-[#10b981] underline hover:text-[#059669] transition-colors">Message</a>{' '}
                                channels. DogmaCode provides proactive compliance to predict and mitigate risks before they escalate.
                            </p>
                            
                            <p>
                                DogmaCode replaces the need for multiple, disconnected solutions and provides a centralized, omni-channel marketing compliance management process. Experience total efficiency with DogmaCode.{' '}
                                <span className="font-semibold text-[#059669]">One Platform. One Process. One Truth.</span>
                            </p>
                        </div>

                        {/* Features list */}
                        <div className="mt-8 space-y-4">
                            {[
                                "Unified compliance oversight across all channels",
                                "Automated review and scoring systems",
                                "Proactive risk prediction and mitigation",
                                "Centralized omni-channel management"
                            ].map((feature, index) => (
                                <div key={index} className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-[#10b981] rounded-full"></div>
                                    <span className="text-gray-600">{feature}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <div className="mt-8">
                            <button className="bg-[#10b981] hover:bg-[#059669] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                                Explore Our Platform
                            </button>
                        </div>
                    </div>

                    {/* Columna derecha - Diagrama circular */}
                    <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '600ms'}}>
                        <div className="relative w-full max-w-lg mx-auto aspect-square">
                            {/* Círculo central */}
                            <div className="absolute inset-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-[#059669] to-[#10b981] rounded-full flex items-center justify-center shadow-2xl z-10">
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-white mb-1">pl</div>
                                    <div className="text-xs text-green-100">DogmaCode</div>
                                </div>
                            </div>

                            {/* Círculo de fondo */}
                            <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
                            <div className="absolute inset-4 border-2 border-gray-100 rounded-full"></div>

                            {/* Iconos alrededor del círculo */}
                            {circleIcons.map((item, index) => (
                                <div
                                    key={item.id}
                                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 hover:scale-110"
                                    style={item.position}
                                    onMouseEnter={() => setActiveIcon(index)}
                                    onMouseLeave={() => setActiveIcon(null)}
                                >
                                    {/* Línea de conexión al centro */}
                                    <div 
                                        className="absolute w-px bg-gray-300 opacity-50"
                                        style={{
                                            height: '120px',
                                            left: '50%',
                                            top: '50%',
                                            transformOrigin: 'top',
                                            transform: `rotate(${index * 51.4}deg)`
                                        }}
                                    ></div>

                                    {/* Icono */}
                                    <div 
                                        className={`
                                            w-16 h-16 rounded-full flex items-center justify-center text-white font-bold shadow-lg transition-all duration-300 relative z-10
                                            ${activeIcon === index ? 'scale-125 shadow-2xl' : 'hover:scale-110'}
                                        `}
                                        style={{ backgroundColor: item.color }}
                                    >
                                        <span className="text-xl">{item.icon}</span>
                                    </div>

                                    {/* Tooltip */}
                                    {activeIcon === index && (
                                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white rounded-lg shadow-xl p-3 border border-gray-200 min-w-max z-20">
                                            <div className="text-sm font-semibold text-gray-800">{item.title}</div>
                                            <div className="text-xs text-gray-500">{item.subtitle}</div>
                                            {/* Flecha del tooltip */}
                                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-white"></div>
                                        </div>
                                    )}
                                </div>
                            ))}

                            {/* Efectos de pulso */}
                            <div className="absolute inset-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-4 border-[#10b981]/30 rounded-full animate-ping"></div>
                            <div className="absolute inset-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 border-2 border-[#10b981]/20 rounded-full animate-ping" style={{animationDelay: "1s"}}></div>
                        </div>
                    </div>
                </div>

                {/* Sección de beneficios */}
                <div className={`mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1200ms'}}>
                    {[
                        {
                            title: "Unified Platform",
                            description: "Single solution for all compliance needs across every channel and touchpoint",
                            icon: "🎯",
                            color: "#10b981"
                        },
                        {
                            title: "Streamlined Process",
                            description: "Simplified workflow from detection to remediation with automated intelligence",
                            icon: "⚡",
                            color: "#059669"
                        },
                        {
                            title: "Single Truth",
                            description: "Comprehensive reporting and analytics for complete visibility and control",
                            icon: "📊",
                            color: "#34d399"
                        }
                    ].map((benefit, index) => (
                        <div 
                            key={benefit.title}
                            className="text-center bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl hover:border-[#10b981]/30 transition-all duration-300 group"
                        >
                            <div 
                                className="w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300"
                                style={{ backgroundColor: `${benefit.color}20` }}
                            >
                                <span>{benefit.icon}</span>
                            </div>
                            <h4 className="text-xl font-bold text-[#059669] mb-4">{benefit.title}</h4>
                            <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                        </div>
                    ))}
                </div>

                {/* Call to action final */}
                <div className={`text-center mt-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1500ms'}}>
                    <div className="inline-block bg-gradient-to-r from-[#10b981]/10 to-[#059669]/10 rounded-2xl p-8 border border-[#10b981]/20">
                        <h3 className="text-3xl font-bold text-[#059669] mb-4">
                            Ready for One Platform Solutions?
                        </h3>
                        <p className="text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                            Transform your compliance strategy with our unified platform that delivers complete oversight, streamlined processes, and unparalleled truth in compliance management.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="bg-[#10b981] hover:bg-[#059669] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                                Start Your Journey
                            </button>
                            <button className="border-2 border-[#10b981] text-[#10b981] hover:bg-[#10b981] hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                                Learn More
                            </button>
                        </div>
                    </div>
                </div>
                
                </div> {/* Cierre del contenedor interno con bordes */}
            </div> {/* Cierre del contenedor principal */}
        </section>
    );
};

export default OnePlatformSection;
