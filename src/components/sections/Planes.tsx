import type React from 'react';
import { useState, useEffect, useRef } from 'react';

interface PlanesProps {
    handlePlanSelection: (planName: string) => void;
}

const Planes: React.FC<PlanesProps> = ({ handlePlanSelection }) => {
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

    return (
        <section id="planes" ref={sectionRef} className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-20 left-20 w-72 h-72 bg-[#25a86b] rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#2f3240] rounded-full blur-3xl"></div>
            </div>

            {/* Subtle pattern overlay */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-full h-full"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2324bd89' fill-opacity='0.05'%3E%3Cpath d='M40 40c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                        backgroundSize: '80px 80px'
                    }}>
                </div>
            </div>

            <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Modern Header */}
                <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}>

                    {/* Main Title */}
                    <h2 className={`font-bold mb-6 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ fontSize: '60px', lineHeight: '1.1', animationDelay: isVisible ? '0.2s' : '0s' }}>
                        <span className="text-[#2f3240] block mb-2">Encuentra el</span>
                        <span className="bg-gradient-to-r from-[#25a86b] to-[#1a8a54] bg-clip-text text-transparent block">
                            Plan Perfecto
                        </span>
                    </h2>

                    {/* Subtitle */}
                    <p className={`text-lg text-gray-600 max-w-6xl mx-auto mb-8 leading-relaxed transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.4s' : '0s' }}>
                        Ya sea que necesites una página básica o una solución corporativa completa, tenemos la opción perfecta para ti.
                        <span className="block text-[#25a86b] font-semibold mt-2">
                            Cada plan incluye hosting gratuito el primer año, diseño profesional y acompañamiento experto.
                        </span>
                        <span className="block text-gray-500 text-sm mt-1">
                            * A partir del segundo año, el hosting tiene un costo de renovación anual. Consulta con nosotros para más detalles.
                        </span>
                    </p>

                    {/* Feature highlights */}
                    <div className={`flex flex-wrap justify-center gap-6 mb-12 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.6s' : '0s' }}>
                        <div className="flex items-center bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200 hover:border-[#25a86b]/30 transition-colors">
                            <i className="fi fi-ss-shield-check text-[#25a86b] mr-2"></i>
                            <span className="text-gray-700 font-medium">Garantía en cada proyecto</span>
                        </div>
                        <div className="flex items-center bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200 hover:border-[#25a86b]/30 transition-colors">
                            <i className="fi fi-ss-rocket text-[#25a86b] mr-2"></i>
                            <span className="text-gray-700 font-medium"> Implementación ágil</span>
                        </div>
                        <div className="flex items-center bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200 hover:border-[#25a86b]/30 transition-colors">
                            <i className="fi fi-ss-headset text-[#25a86b] mr-2"></i>
                            <span className="text-gray-700 font-medium">Soporte continuo 24/7</span>
                        </div>
                    </div>
                </div>

                {/* Plan Emprendedores - Card destacada */}
                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-[1600px] mx-auto">
                    {/* Plan Emprendedores */}
                    <div className={`relative group bg-gradient-to-br from-[#25a86b]/10 via-white to-[#1a8a54]/5 backdrop-blur-lg border-2 border-[#25a86b]/30 rounded-2xl p-6 hover:border-[#25a86b]/60 transition-all duration-500 flex flex-col hover:scale-105 hover:-translate-y-4 shadow-lg hover:shadow-2xl hover:shadow-[#25a86b]/15 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.55s' : '0s' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                        <div className="relative z-10 text-center flex-1">
                            <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#25a86b]/15 text-[#25a86b] text-sm font-medium mb-4">
                                <span className="w-2 h-2 bg-[#25a86b] rounded-full mr-2"></span>
                                Emprendedor
                            </div>

                            <h3 className="text-2xl font-bold text-[#2f3240] mb-2 group-hover:text-[#25a86b] transition-colors duration-300">Web Emprendedor</h3>
                            <div className="text-4xl font-bold text-[#25a86b] mb-1 transition-all duration-300 group-hover:scale-110">
                                $250
                                <span className="text-lg text-gray-500 font-normal">/único pago</span>
                            </div>
                            <div className="text-xs text-gray-400 mb-6">≈ Q1,950 GTQ</div>

                            <ul className="text-left space-y-3 mb-8">
                                {[
                                    'Sitio web profesional responsive',
                                    'Diseño mobile-first',
                                    'Formulario de contacto',
                                    'Optimización SEO básica',
                                    'Velocidad de carga optimizada',
                                    '1 año de hosting gratuito',
                                    'Certificado SSL incluido',
                                    'Soporte técnico incluido',
                                ].map((item, i) => (
                                    <li key={item} className={`flex items-center group-hover:translate-x-1 transition-transform duration-300`} style={{ transitionDelay: `${i * 25}ms` }}>
                                        <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                                            <span className="text-green-600 text-sm font-bold">✓</span>
                                        </div>
                                        <span className="text-gray-700 text-sm">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <button
                            onClick={() => handlePlanSelection('Plan Emprendedores')}
                            className="relative z-10 w-full bg-gradient-to-r from-[#25a86b] to-[#1fa876] text-white py-4 rounded-xl font-semibold hover:from-[#1fa876] hover:to-[#25a86b] transition-all duration-300 mt-auto hover:scale-105 shadow-lg hover:shadow-xl transform hover:-translate-y-1 group-hover:shadow-[#25a86b]/25"
                        >
                            <span className="relative z-10">Quiero este plan</span>
                            <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </button>
                    </div>
                    <div className={`relative group bg-gradient-to-br from-white to-gray-50/50 backdrop-blur-lg border border-gray-200/60 rounded-2xl p-6 hover:border-[#25a86b]/50 transition-all duration-500 flex flex-col hover:scale-105 hover:-translate-y-4 shadow-lg hover:shadow-2xl hover:shadow-[#25a86b]/10 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.6s' : '0s' }}>
                        {/* Glow effect background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                        {/* Content */}
                        <div className="relative z-10 text-center flex-1">
                            {/* Badge */}
                            <div className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-sm font-medium mb-4">
                                <span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
                                Crecimiento
                            </div>

                            <h3 className="text-2xl font-bold text-[#2f3240] mb-2 group-hover:text-[#25a86b] transition-colors duration-300">Web Starter</h3>
                            <div className={`text-4xl font-bold text-[#25a86b] mb-1 transition-all duration-300 group-hover:scale-110 }`}>
                                $299
                                <span className="text-lg text-gray-500 font-normal">/único pago</span>
                            </div>
                            <div className="text-xs text-gray-400 mb-6">≈ Q2,330 GTQ</div>
                            {/* Features list with improved styling */}
                            <ul className="text-left space-y-3 mb-8">
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Diseño web profesional</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-75">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Hasta 5 páginas</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-100">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Diseño Responsive (móvil y tablet)</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-150">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Formulario de contacto personalizado</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-200">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Optimización SEO básica</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-250">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">1 año de hosting gratuito</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-300">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Certificado SSL incluido</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-325">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">1 correo corporativo</span>
                                </li>
                            </ul>
                        </div>

                        {/* Button with enhanced styling */}
                        <button
                            onClick={() => handlePlanSelection('Web Starter')}
                            className="relative z-10 w-full bg-gradient-to-r from-[#25a86b] to-[#1fa876] text-white py-4 rounded-xl font-semibold hover:from-[#1fa876] hover:to-[#25a86b] transition-all duration-300 mt-auto hover:scale-105 shadow-lg hover:shadow-xl transform hover:-translate-y-1 group-hover:shadow-[#25a86b]/25"
                        >
                            <span className="relative z-10">Empezar con este plan</span>
                            <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </button>
                    </div>

                    {/* Plan Medio */}
                    <div className={`relative group bg-gradient-to-br from-white to-blue-50/30 backdrop-blur-lg border border-blue-200/60 rounded-2xl p-6 hover:border-[#25a86b]/50 transition-all duration-500 flex flex-col hover:scale-105 hover:-translate-y-4 shadow-lg hover:shadow-2xl hover:shadow-[#25a86b]/10 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.7s' : '0s' }}>
                        {/* Glow effect background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b]/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                        {/* Content */}
                        <div className="relative z-10 text-center flex-1">
                            {/* Badge */}
                            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-4">
                                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                                Popular
                            </div>

                            <h3 className="text-2xl font-bold text-[#2f3240] mb-2 group-hover:text-[#25a86b] transition-colors duration-300">Web Professional</h3>
                            <div className={`text-4xl font-bold text-[#25a86b] mb-1 transition-all duration-300 group-hover:scale-110 }`}>
                                $449
                                <span className="text-lg text-gray-500 font-normal">/único pago</span>
                            </div>
                            <div className="text-xs text-gray-400 mb-6">≈ Q3,500 GTQ</div>
                            {/* Features list with improved styling */}
                            <ul className="text-left space-y-3 mb-8">
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Todo lo incluido en Web Starter</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-75">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Hasta 8 páginas</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-100">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Blog integrado</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-150">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Galería de imágenes profesional</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-200">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Integración Google Analytics</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-250">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Integración con WhatsApp</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-275">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">1 año de hosting gratuito</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-300">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Certificado SSL incluido</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-325">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">5 correos corporativos</span>
                                </li>
                            </ul>
                        </div>

                        {/* Button with enhanced styling */}
                        <button
                            onClick={() => handlePlanSelection('Web Professional')}
                            className="relative z-10 w-full bg-gradient-to-r from-[#25a86b] to-[#1fa876] text-white py-4 rounded-xl font-semibold hover:from-[#1fa876] hover:to-[#25a86b] transition-all duration-300 mt-auto hover:scale-105 shadow-lg hover:shadow-xl transform hover:-translate-y-1 group-hover:shadow-[#25a86b]/25"
                        >
                            <span className="relative z-10">Empezar con este plan</span>
                            <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </button>
                    </div>

                    {/* Plan Avanzado */}
                    <div className={`relative group bg-gradient-to-br from-white to-purple-50/30 backdrop-blur-lg border-2 border-[#25a86b]/30 rounded-2xl p-6 hover:border-[#25a86b]/60 transition-all duration-500 flex flex-col hover:scale-105 hover:-translate-y-4 shadow-xl hover:shadow-2xl hover:shadow-[#25a86b]/20 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.8s' : '0s' }}>
                        {/* Popular badge */}
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#25a86b] to-[#1fa876] text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                            Más Popular
                        </div>

                        {/* Glow effect background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b]/10 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                        {/* Content */}
                        <div className="relative z-10 text-center flex-1">
                            {/* Badge */}
                            <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#25a86b]/10 text-[#25a86b] text-sm font-medium mb-4">
                                <span className="w-2 h-2 bg-[#25a86b] rounded-full mr-2"></span>
                                Recomendado
                            </div>

                            <h3 className="text-2xl font-bold text-[#2f3240] mb-2 group-hover:text-[#25a86b] transition-colors duration-300">Web Enterprise</h3>
                            <div className={`text-4xl font-bold text-[#25a86b] mb-1 transition-all duration-300 group-hover:scale-110 }`}>
                                $699
                                <span className="text-lg text-gray-500 font-normal">/único pago</span>
                            </div>
                            <div className="text-xs text-gray-400 mb-6">≈ Q5,450 GTQ</div>
                            {/* Features list with improved styling */}
                            <ul className="text-left space-y-3 mb-8">
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Todo lo incluido en Web Professional</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-75">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Hasta 15 páginas</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-100">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Tienda en línea básica (hasta 50 productos)</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-150">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Panel de administración autogestionable</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-200">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Integración completa con redes sociales</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-250">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">1 año de hosting gratuito</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-300">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Certificado SSL incluido</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-325">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">15 correos corporativos</span>
                                </li>
                            </ul>
                        </div>

                        {/* Button with enhanced styling */}
                        <button
                            onClick={() => handlePlanSelection('Web Enterprise')}
                            className="relative z-10 w-full bg-gradient-to-r from-[#25a86b] to-[#1fa876] text-white py-4 rounded-xl font-semibold hover:from-[#1fa876] hover:to-[#25a86b] transition-all duration-300 mt-auto hover:scale-105 shadow-lg hover:shadow-xl transform hover:-translate-y-1 group-hover:shadow-[#25a86b]/25"
                        >
                            <span className="relative z-10">Empezar con este plan</span>
                            <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </button>
                    </div>

                    {/* Plan Premium */}
                    <div className={`relative group bg-gradient-to-br from-white to-yellow-50/30 backdrop-blur-lg border border-yellow-200/60 rounded-2xl p-6 hover:border-[#25a86b]/50 transition-all duration-500 flex flex-col hover:scale-105 hover:-translate-y-4 shadow-lg hover:shadow-2xl hover:shadow-[#25a86b]/10 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.9s' : '0s' }}>
                        {/* Glow effect background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b]/5 to-yellow-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                        {/* Content */}
                        <div className="relative z-10 text-center flex-1">
                            {/* Badge */}
                            <div className="inline-flex items-center px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-sm font-medium mb-4">
                                <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                                Premium
                            </div>

                            <h3 className="text-2xl font-bold text-[#2f3240] mb-2 group-hover:text-[#25a86b] transition-colors duration-300">Web Ultimate</h3>
                            <div className={`text-4xl font-bold text-[#25a86b] mb-1 transition-all duration-300 group-hover:scale-110 }`}>
                                $999
                                <span className="text-lg text-gray-500 font-normal">/único pago</span>
                            </div>
                            <div className="text-xs text-gray-400 mb-6">≈ Q7,790 GTQ</div>
                            {/* Features list with improved styling */}
                            <ul className="text-left space-y-3 mb-8">
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Todo lo incluido en Web Enterprise</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-75">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Páginas ilimitadas</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-100">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Tienda en línea avanzada (productos ilimitados)</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-150">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Panel administración avanzado</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-200">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Sitio multilingüe (varios idiomas)</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-250">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Soporte dedicado 24/7</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-275">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">1 año de hosting gratuito</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-300">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">Certificado SSL incluido</span>
                                </li>
                                <li className="flex items-center group-hover:translate-x-1 transition-transform duration-300 delay-325">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-green-600 text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700">25 correos corporativos</span>
                                </li>
                            </ul>
                        </div>

                        {/* Button with enhanced styling */}
                        <button
                            onClick={() => handlePlanSelection('Web Ultimate')}
                            className="relative z-10 w-full bg-gradient-to-r from-[#25a86b] to-[#1fa876] text-white py-4 rounded-xl font-semibold hover:from-[#1fa876] hover:to-[#25a86b] transition-all duration-300 mt-auto hover:scale-105 shadow-lg hover:shadow-xl transform hover:-translate-y-1 group-hover:shadow-[#25a86b]/25"
                        >
                            <span className="relative z-10">Empezar con este plan</span>
                            <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </button>
                    </div>
                </div>

                {/* CTA secundario */}
                <div className={`text-center mt-12 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '1s' : '0s' }}>
                    <p className="text-gray-600 mb-4">Cada proyecto es diferente. Construimos el tuyo a la medida.</p>
                    <a
                        href="/planes"
                        className="inline-flex items-center gap-2 border border-[#25a86b] text-[#25a86b] px-6 py-3 rounded-lg font-medium hover:bg-[#25a86b] hover:text-white transition-all duration-300"
                    >
                        Ver comparativa completa de planes
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Planes;
