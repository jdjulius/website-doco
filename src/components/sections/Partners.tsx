import type React from 'react';
import { useState, useEffect, useRef } from 'react';

const Partners: React.FC = () => {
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

    const partners = [
        { 
            name: "Microsoft", 
            icon: "🏢", 
            description: "Partner oficial Azure",
            category: "Cloud",
            color: "from-blue-600 to-blue-800"
        },
        { 
            name: "Google Cloud", 
            icon: "☁️", 
            description: "Partner certificado GCP",
            category: "Cloud",
            color: "from-blue-500 to-green-500"
        },
        { 
            name: "AWS", 
            icon: "🌐", 
            description: "Amazon Web Services Partner",
            category: "Cloud",
            color: "from-orange-500 to-yellow-500"
        },
        { 
            name: "Vercel", 
            icon: "▲", 
            description: "Deploy y hosting moderno",
            category: "Hosting",
            color: "from-gray-800 to-black"
        },
        { 
            name: "Netlify", 
            icon: "🚀", 
            description: "JAMstack deployment",
            category: "Hosting",
            color: "from-cyan-500 to-blue-600"
        },
        { 
            name: "MongoDB", 
            icon: "🍃", 
            description: "Atlas Database Partner",
            category: "Database",
            color: "from-green-600 to-green-800"
        },
        { 
            name: "Stripe", 
            icon: "💳", 
            description: "Payments infrastructure",
            category: "Payments",
            color: "from-purple-600 to-blue-600"
        },
        { 
            name: "OpenAI", 
            icon: "🤖", 
            description: "AI/ML integration",
            category: "AI",
            color: "from-green-400 to-blue-500"
        },
        { 
            name: "GitHub", 
            icon: "🐙", 
            description: "Code hosting & CI/CD",
            category: "DevOps",
            color: "from-gray-700 to-gray-900"
        },
        { 
            name: "Docker", 
            icon: "🐳", 
            description: "Containerization platform",
            category: "DevOps",
            color: "from-blue-400 to-blue-600"
        },
        { 
            name: "Cloudflare", 
            icon: "🔐", 
            description: "Security & performance",
            category: "Security",
            color: "from-orange-500 to-red-500"
        },
        { 
            name: "Figma", 
            icon: "🎨", 
            description: "Design collaboration",
            category: "Design",
            color: "from-purple-500 to-pink-500"
        }
    ];

    // Duplicamos los partners para crear el efecto infinito
    const duplicatedPartners = [...partners, ...partners];    return (
        <section id="partners" ref={sectionRef} className="py-24 bg-gradient-to-br from-[#ffffff] via-[#f8fffe] to-[#f0fdf4] overflow-hidden">
            {/* Bordes laterales decorativos */}
            <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-transparent via-[#25a86b]/50 to-transparent"></div>
            <div className="absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-transparent via-[#25a86b]/50 to-transparent"></div>
            
            {/* Bordes laterales más anchos con gradiente */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#25a86b]/5 to-transparent pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#25a86b]/5 to-transparent pointer-events-none"></div>
            
            {/* Efectos de fondo */}
            <div className="absolute inset-0">
                {/* Formas decorativas */}
                <div className="absolute top-20 left-10 w-64 h-64 bg-[#25a86b]/5 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#25a86b]/3 rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
                
                {/* Grid pattern sutil */}
                <div className="absolute inset-0 opacity-5">
                    <div className="w-full h-full" style={{
                        backgroundImage: 'radial-gradient(circle at 25px 25px, #25a86b 2px, transparent 0)',
                        backgroundSize: '50px 50px'
                    }}></div>
                </div>
            </div>

            <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
                {/* Contenedor interno con bordes adicionales */}
                <div className="relative">
                    {/* Bordes internos sutiles */}
                    <div className="absolute inset-y-0 -left-4 w-px bg-gradient-to-b from-transparent via-[#25a86b]/20 to-transparent"></div>
                    <div className="absolute inset-y-0 -right-4 w-px bg-gradient-to-b from-transparent via-[#25a86b]/20 to-transparent"></div>
                {/* Header mejorado */}
                <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <div className="inline-block relative mb-8">
                        <h2 className="text-5xl md:text-7xl font-bold mb-6">
                            <span className="text-[#0b170b]">Aliados</span>
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25a86b] to-[#1a8a54]">
                                Estratégicos
                            </span>
                        </h2>
                        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-[#25a86b] rounded-full"></div>
                    </div>
                    <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                        Colaboramos con los líderes tecnológicos más reconocidos del mundo para 
                        <span className="text-[#25a86b] font-semibold"> garantizar soluciones de clase mundial</span>
                    </p>
                </div>

                {/* Grid de partners moderno */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
                    {partners.map((partner, index) => (
                        <div
                            key={partner.name}
                            className={`
                                group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl 
                                border border-gray-100 hover:border-[#25a86b]/30
                                transition-all duration-500 cursor-pointer
                                hover:scale-105 hover:-translate-y-2
                                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                            `}
                            style={{
                                animationDelay: isVisible ? `${0.6 + index * 0.1}s` : '0s',
                            }}
                        >
                            {/* Gradiente de fondo dinámico */}
                            <div className={`
                                absolute inset-0 rounded-2xl transition-all duration-500 opacity-0 group-hover:opacity-10
                                bg-gradient-to-br ${partner.color}
                            `}></div>

                            {/* Contenido */}
                            <div className="relative z-10">
                                {/* Header con categoría e icono */}
                                <div className="flex justify-between items-start mb-4">
                                    <span className="text-xs font-medium text-[#25a86b] bg-[#25a86b]/10 px-2 py-1 rounded-full">
                                        {partner.category}
                                    </span>
                                    <div className="text-3xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                                        {partner.icon}
                                    </div>
                                </div>

                                {/* Nombre del partner */}
                                <h3 className="text-lg font-bold text-[#0b170b] mb-2 group-hover:text-[#25a86b] transition-colors duration-300">
                                    {partner.name}
                                </h3>

                                {/* Descripción */}
                                <p className="text-sm text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                                    {partner.description}
                                </p>

                                {/* Status indicator */}
                                <div className="mt-4 pt-4 border-t border-gray-100 group-hover:border-[#25a86b]/30 transition-colors duration-300">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                        <span className="text-xs text-gray-500 group-hover:text-[#25a86b] transition-colors duration-300">
                                            Partner Activo
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Certificaciones y badges */}
                <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1.5s'}}>
                    <div className="bg-gradient-to-r from-[#25a86b]/10 to-[#25a86b]/10 rounded-2xl p-8 border border-[#25a86b]/20">
                        <h3 className="text-2xl font-bold text-[#0b170b] mb-4">
                            Certificaciones Profesionales
                        </h3>
                        <p className="text-gray-600 mb-6 max-w-3xl mx-auto">
                            Nuestras certificaciones y partnerships garantizan que trabajas con expertos reconocidos en la industria.
                        </p>
                        
                        {/* Badges de certificación */}
                        <div className="flex flex-wrap justify-center gap-4">
                            {[
                                "AWS Certified",
                                "Google Cloud Partner",
                                "Microsoft Azure",
                                "GitHub Partner"
                            ].map((cert, index) => (
                                <div 
                                    key={cert}
                                    className="bg-white rounded-full px-4 py-2 shadow-md border border-[#25a86b]/20 hover:border-[#25a86b]/50 transition-colors duration-300"
                                >
                                    <span className="text-sm font-medium text-[#0b170b]">{cert}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                
                </div> {/* Cierre del contenedor interno con bordes */}
            </div> {/* Cierre del contenedor principal */}
        </section>
    );
};

export default Partners;
