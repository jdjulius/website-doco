import type React from 'react';
import { useState, useEffect, useRef } from 'react';

const NuestroProceso: React.FC = () => {
    const [selectedStep, setSelectedStep] = useState(0);
    const [expandedMobileStep, setExpandedMobileStep] = useState<number | null>(0);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            {
                threshold: 0.2, // Se activa cuando el 20% de la sección es visible
                rootMargin: '0px 0px -50px 0px' // Se activa un poco antes de que llegue al borde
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

    const processSteps = [
        {
            id: 1,
            title: "Ideate",
            subtitle: "Conceptualización y Estrategia",
            description: "Comenzamos entendiendo tu visión y objetivos. Realizamos una investigación profunda de tu mercado, competencia y audiencia objetivo para crear una estrategia sólida que guíe todo el proyecto.",
            icon: "fi fi-ss-bulb",
            color: "bg-gray-100 text-gray-700"
        },
        {
            id: 2,
            title: "Design",
            subtitle: "Wireframes, Mockups y Prototipos",
            description: "Creamos wireframes detallados y prototipos interactivos. Diseñamos la experiencia de usuario (UX) y la interfaz (UI) enfocándonos en la usabilidad, accesibilidad y conversión.",
            icon: "fi fi-ss-palette",
            color: "bg-gray-100 text-gray-700"
        },
        {
            id: 3,
            title: "Develop",
            subtitle: "Construcción y Codificación",
            description: "Aquí es donde la magia sucede. Nuestros ingenieros de software altamente calificados construyen tu producto utilizando las tecnologías más avanzadas y las mejores prácticas de la industria. Adoptamos metodologías ágiles para garantizar un desarrollo eficiente, transparente y adaptable, entregando funcionalidades de alta calidad en cada iteración.",
            icon: "fi fi-ss-rocket",
            color: "bg-[#24bd89] text-white"
        },
        {
            id: 4,
            title: "Maintain",
            subtitle: "Soporte y Optimización Continua",
            description: "Proporcionamos mantenimiento continuo, actualizaciones de seguridad, optimización de rendimiento y soporte técnico para asegurar que tu sitio web funcione perfectamente a largo plazo.",
            icon: "fi fi-ss-settings",
            color: "bg-gray-100 text-gray-700"
        },
        {
            id: 5,
            title: "Scale",
            subtitle: "Crecimiento y Evolución",
            description: "Analizamos métricas de rendimiento y comportamiento del usuario para implementar mejoras continuas. Escalamos tu solución conforme crece tu negocio, añadiendo nuevas funcionalidades y optimizaciones.",
            icon: "fi fi-ss-arrow-up",
            color: "bg-gray-100 text-gray-700"
        }
    ];

    const toggleMobileStep = (index: number) => {
        setExpandedMobileStep(expandedMobileStep === index ? null : index);
    };

    return (
        <section id="nuestro-proceso" ref={sectionRef} className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}>
                    <h2 className={`text-5xl md:text-6xl font-bold mb-4 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.2s' : '0s' }}>
                        <span className="text-gray-900">Nuestro Proceso de</span>
                        <span className="block text-[#24bd89]">Trabajo</span>
                    </h2>
                    <p className={`text-lg text-gray-600 max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.4s' : '0s' }}>
                        Un enfoque estructurado y probado que garantiza resultados excepcionales en cada proyecto
                    </p>
                </div>
                <div className={`grid lg:grid-cols-2 gap-8 items-stretch transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.6s' : '0s' }}>
                    {/* Versión Desktop - Lista de pasos */}
                    <div className="hidden lg:block space-y-3">
                        {processSteps.map((step, index) => (
                            <div
                                key={step.id}
                                onClick={() => setSelectedStep(index)}
                                className={`process-step p-4 rounded-xl cursor-pointer transition-all duration-500 border-2 hover:shadow-lg transform hover:scale-105 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'} ${selectedStep === index
                                    ? 'border-[#24bd89] bg-[#24bd89] text-white shadow-lg scale-105'
                                    : 'border-gray-200 bg-white text-gray-700 hover:border-[#24bd89] hover:shadow-md'
                                    }`}
                                style={{ animationDelay: isVisible ? `${0.8 + index * 0.1}s` : '0s' }}
                            >
                                <div className="flex items-center space-x-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isVisible ? 'animate-pulse-icon' : ''} ${selectedStep === index
                                        ? 'bg-white text-[#24bd89] shadow-md'
                                        : 'bg-[#24bd89] text-white hover:scale-110'
                                        }`}>
                                        <span className="text-sm font-bold">0{step.id}</span>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-lg font-bold mb-1 transition-colors duration-300">{step.title}</h3>
                                        <p className={`text-sm transition-colors duration-300 ${selectedStep === index ? 'text-green-100' : 'text-gray-500'
                                            }`}>
                                            {step.subtitle}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-center">
                                        <i className={`${step.icon} text-xl transition-all duration-300 hover:scale-110 ${isVisible ? 'animate-glow' : ''}`} style={{ animationDelay: isVisible ? `${1.2 + index * 0.1}s` : '0s' }}></i>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Versión Desktop - Contenido dinámico */}
                    <div className="hidden lg:block h-full">
                        <div className={`bg-[#2f3240] rounded-2xl p-8 text-white h-full flex flex-col justify-center transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '1.2s' : '0s' }}>
                            <div className="text-center mb-6">
                                <div className={`mb-4 transition-all duration-500 ${isVisible ? 'animate-pulse-icon' : ''}`}>
                                    <i className={`${processSteps[selectedStep].icon} text-5xl text-[#24bd89] transition-all duration-500`}></i>
                                </div>
                                <h3 className="text-2xl font-bold text-[#24bd89] mb-3 transition-all duration-500">
                                    {processSteps[selectedStep].title}
                                </h3>
                                <p className="text-lg text-gray-300 mb-6 transition-all duration-500">
                                    {processSteps[selectedStep].subtitle}
                                </p>
                            </div>

                            <div className="flex-1 flex items-center justify-center px-4">
                                <p className={`text-gray-300 leading-relaxed text-lg text-center max-w-md mx-auto transition-all duration-500 ${isVisible ? 'animate-shimmer' : ''}`}>
                                    {processSteps[selectedStep].description}
                                </p>
                            </div>

                            {/* Indicadores de pasos */}
                            <div className="flex justify-center space-x-3 mt-8">
                                {processSteps.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedStep(index)}
                                        className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${selectedStep === index
                                            ? 'bg-[#24bd89] scale-125 shadow-lg'
                                            : 'bg-gray-500 hover:bg-gray-400'
                                            }`}
                                        style={{ animationDelay: isVisible ? `${1.5 + index * 0.1}s` : '0s' }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>                {/* Versión Móvil - Acordeón */}
                    <div className="lg:hidden col-span-2 space-y-4">
                        {processSteps.map((step, index) => (
                            <div
                                key={step.id}
                                className={`border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}
                                style={{ animationDelay: isVisible ? `${0.8 + index * 0.1}s` : '0s' }}
                            >
                                {/* Cabecera del acordeón */}
                                <div
                                    onClick={() => toggleMobileStep(index)}
                                    className={`p-4 cursor-pointer transition-all duration-300 relative hover:shadow-md ${expandedMobileStep === index
                                        ? 'bg-[#24bd89] text-white'
                                        : 'bg-white text-gray-900 hover:bg-gray-50'
                                        }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-4">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isVisible ? 'animate-pulse-icon' : ''} ${expandedMobileStep === index
                                                ? 'bg-white text-[#24bd89] shadow-md'
                                                : 'bg-[#24bd89] text-white hover:scale-110'
                                                }`}>
                                                <span className="text-sm font-bold">0{step.id}</span>
                                            </div>
                                            <div>
                                                <h3 className={`text-lg font-bold transition-colors duration-300 ${expandedMobileStep === index ? 'text-white' : 'text-gray-900'
                                                    }`}>{step.title}</h3>
                                                <p className={`text-sm transition-colors duration-300 ${expandedMobileStep === index ? 'text-green-100' : 'text-gray-500'
                                                    }`}>{step.subtitle}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center">
                                            <div className={`transition-all duration-300 ${isVisible ? 'animate-glow' : ''} ${expandedMobileStep === index
                                                ? 'rotate-180 text-white'
                                                : 'text-[#24bd89] hover:scale-110'
                                                }`}
                                                style={{
                                                    animation: expandedMobileStep !== index ? 'slowPulse 3s ease-in-out infinite' : 'none',
                                                    animationDelay: isVisible ? `${1.2 + index * 0.1}s` : '0s'
                                                }}>
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M7 10l5 5 5-5z" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Contenido expandible del acordeón */}
                                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${expandedMobileStep === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                    }`}>
                                    <div className="bg-[#2f3240] p-6 text-white">
                                        <div className="text-center mb-4">
                                            <i className={`${step.icon} text-4xl text-[#24bd89] mb-3 transition-all duration-300 hover:scale-110 ${isVisible ? 'animate-glow' : ''}`}></i>
                                            <h4 className="text-xl font-bold text-[#24bd89] mb-2 transition-colors duration-300">{step.title}</h4>
                                        </div>
                                        <p className={`text-gray-300 leading-relaxed text-center transition-colors duration-300 ${isVisible ? 'animate-shimmer' : ''}`}>
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default NuestroProceso;
