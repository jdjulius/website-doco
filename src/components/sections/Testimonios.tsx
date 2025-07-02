import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackSectionView } from '../../utils/analytics';

const Testimonios: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [currentTestimonial, setCurrentTestimonial] = useState(0);
    const sectionRef = useRef<HTMLElement>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('testimonios');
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

    // Auto-rotate testimonials
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const testimonials = [
        {
            id: 1,
            name: "María González",
            position: "CEO",
            company: "TechStart Solutions",
            image: "👩‍💼",
            content: "El equipo de DogmaCode transformó completamente nuestra presencia digital. Su profesionalismo y atención al detalle superaron todas nuestras expectativas. ¡Recomendados al 100%!",
            rating: 5,
            project: "E-commerce Platform"
        },
        {
            id: 2,
            name: "Carlos Rodríguez",
            position: "Director de Marketing",
            company: "Innovate Corp",
            image: "👨‍💻",
            content: "Trabajar con DogmaCode fue una experiencia excepcional. Entregaron un sitio web moderno, rápido y perfectamente optimizado. Los resultados hablan por sí solos: 300% más conversiones.",
            rating: 5,
            project: "Corporate Website"
        },
        {
            id: 3,
            name: "Ana Martínez",
            position: "Fundadora",
            company: "Creative Studio",
            image: "👩‍🎨",
            content: "La creatividad y expertise técnico de DogmaCode nos ayudó a materializar nuestra visión exactamente como la imaginamos. Su proceso de desarrollo es impecable y muy colaborativo.",
            rating: 5,
            project: "Portfolio Website"
        },
        {
            id: 4,
            name: "Roberto Silva",
            position: "Gerente General",
            company: "EcoSolutions",
            image: "👨‍💼",
            content: "Desde el primer contacto hasta la entrega final, DogmaCode demostró ser un socio estratégico invaluable. Su comprensión de nuestras necesidades fue extraordinaria.",
            rating: 5,
            project: "Business Platform"
        }
    ];

    const nextTestimonial = () => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const goToTestimonial = (index: number) => {
        setCurrentTestimonial(index);
    };

    const handleContactClick = () => {
        navigate('/contacto');
    };

    return (
        <section id="testimonios" ref={sectionRef} className="relative py-24 bg-[#ffffff] overflow-hidden">
            {/* Efectos de fondo */}
            <div className="absolute inset-0">
                {/* Gradiente sutil */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#f8fffe] via-[#ffffff] to-[#f0fdf4] opacity-60"></div>
                
                {/* Formas decorativas */}
                <div className="absolute top-20 left-10 w-64 h-64 bg-[#25a86b]/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#25a86b]/3 rounded-full blur-3xl"></div>
                
                {/* Puntos decorativos */}
                <div className="absolute inset-0 opacity-20">
                    {[...Array(12)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-2 h-2 bg-[#25a86b] rounded-full animate-pulse"
                            style={{
                                left: `${15 + (i * 8)}%`,
                                top: `${20 + (i % 4) * 20}%`,
                                animationDelay: `${i * 0.5}s`
                            }}
                        ></div>
                    ))}
                </div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <div className="inline-block relative mb-8">
                        <h2 className="text-5xl md:text-6xl font-bold text-[#0b170b] mb-4">
                            Testimonios
                        </h2>
                        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-[#25a86b] rounded-full"></div>
                    </div>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Lo que nuestros clientes dicen sobre su experiencia trabajando con nosotros
                    </p>
                </div>

                {/* Testimonial principal */}
                <div className={`relative mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
                    <div className="max-w-5xl mx-auto">
                        <div className="relative bg-gradient-to-br from-[#ffffff] to-[#f8fffe] rounded-3xl p-12 shadow-xl border border-[#e9f7f0] overflow-hidden">
                            {/* Quote icon */}
                            <div className="absolute top-8 left-8 text-6xl text-[#25a86b]/20">
                                "
                            </div>
                            
                            {/* Content */}
                            <div className="relative z-10">
                                <div className="text-center mb-8">
                                    <div className="text-6xl mb-6">
                                        {testimonials[currentTestimonial].image}
                                    </div>
                                    <blockquote className="text-2xl md:text-3xl text-[#0b170b] font-light leading-relaxed mb-8 italic">
                                        "{testimonials[currentTestimonial].content}"
                                    </blockquote>
                                    
                                    {/* Rating */}
                                    <div className="flex justify-center mb-6">
                                        {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                                            <span key={i} className="text-[#25a86b] text-2xl mx-1">★</span>
                                        ))}
                                    </div>
                                </div>
                                
                                {/* Author info */}
                                <div className="text-center">
                                    <h4 className="text-xl font-bold text-[#0b170b] mb-2">
                                        {testimonials[currentTestimonial].name}
                                    </h4>
                                    <p className="text-[#25a86b] font-semibold mb-1">
                                        {testimonials[currentTestimonial].position}
                                    </p>
                                    <p className="text-gray-600 mb-3">
                                        {testimonials[currentTestimonial].company}
                                    </p>
                                    <div className="inline-block bg-[#25a86b]/10 rounded-full px-4 py-2">
                                        <span className="text-sm text-[#25a86b] font-medium">
                                            Proyecto: {testimonials[currentTestimonial].project}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Controles de navegación */}
                <div className={`flex justify-center items-center space-x-6 mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '400ms' }}>
                    {/* Botón anterior */}
                    <button
                        onClick={prevTestimonial}
                        className="w-12 h-12 bg-[#25a86b] hover:bg-[#1a8a54] rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    {/* Indicadores */}
                    <div className="flex space-x-3">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToTestimonial(index)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                    index === currentTestimonial
                                        ? 'bg-[#25a86b] scale-125'
                                        : 'bg-gray-300 hover:bg-[#25a86b]/50'
                                }`}
                            ></button>
                        ))}
                    </div>

                    {/* Botón siguiente */}
                    <button
                        onClick={nextTestimonial}
                        className="w-12 h-12 bg-[#25a86b] hover:bg-[#1a8a54] rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>

                {/* Grid de testimonios pequeños */}
                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '600ms' }}>
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={testimonial.id}
                            onClick={() => goToTestimonial(index)}
                            className={`cursor-pointer bg-[#ffffff] rounded-2xl p-6 border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                                index === currentTestimonial
                                    ? 'border-[#25a86b] shadow-lg scale-105'
                                    : 'border-[#e9f7f0] hover:border-[#25a86b]/50'
                            }`}
                        >
                            <div className="text-center">
                                <div className="text-3xl mb-3">{testimonial.image}</div>
                                <h5 className="font-bold text-[#0b170b] mb-1 text-sm">
                                    {testimonial.name}
                                </h5>
                                <p className="text-xs text-[#25a86b] mb-2">
                                    {testimonial.position}
                                </p>
                                <p className="text-xs text-gray-500 mb-3">
                                    {testimonial.company}
                                </p>
                                <div className="flex justify-center">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <span key={i} className="text-[#25a86b] text-xs">★</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to action */}
                <div className={`text-center mt-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '800ms' }}>
                    <div className="inline-block bg-gradient-to-r from-[#25a86b]/10 to-[#25a86b]/10 rounded-2xl p-8 border border-[#25a86b]/20">
                        <h3 className="text-2xl font-bold text-[#0b170b] mb-4">
                            ¿Listo para ser nuestro próximo caso de éxito?
                        </h3>
                        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                            Únete a nuestros clientes satisfechos y transforma tu presencia digital con soluciones innovadoras y resultados excepcionales.
                        </p>
                        <button 
                            onClick={handleContactClick}
                            className="bg-[#25a86b] hover:bg-[#1a8a54] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105"
                        >
                            Iniciar mi Proyecto
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonios;
