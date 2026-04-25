import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView } from '../../utils/analytics';

const TestimoniosCompactos: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('testimonios_carousel');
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

    // Auto-play carousel
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % Math.ceil(testimonials.length / 3));
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    const testimonials = [
        {
            id: 1,
            name: "Laura Pérez",
            position: "CEO",
            company: "Digital Ventures",
            content: "Trabajo excepcional. El equipo entendió perfectamente nuestras necesidades y entregó resultados sobresalientes.",
            rating: 5
        },
        {
            id: 2,
            name: "Miguel Torres",
            position: "Director",
            company: "StartupFlow",
            content: "Profesionales de primera clase. Cumplieron con todos los plazos y la calidad superó nuestras expectativas.",
            rating: 5
        },
        {
            id: 3,
            name: "Carmen López",
            position: "Marketing Manager",
            company: "BrandForce",
            content: "Diseño moderno y funcional. Exactamente lo que necesitábamos para nuestro crecimiento digital.",
            rating: 5
        },
        {
            id: 4,
            name: "Diego Ramírez",
            position: "Founder",
            company: "TechInnovate",
            content: "Equipo experto que transformó completamente nuestra presencia online con un enfoque estratégico.",
            rating: 5
        },
        {
            id: 5,
            name: "Sofía Herrera",
            position: "Product Manager",
            company: "NextGen Solutions",
            content: "Calidad excepcional y soporte continuo. Una inversión que definitivamente valió la pena.",
            rating: 5
        },
        {
            id: 6,
            name: "Alberto Méndez",
            position: "CTO",
            company: "DevCorp",
            content: "Tecnología avanzada implementada de manera impecable. Resultados que hablan por sí solos.",
            rating: 5
        }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % Math.ceil(testimonials.length / 3));
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + Math.ceil(testimonials.length / 3)) % Math.ceil(testimonials.length / 3));
    };

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    const getVisibleTestimonials = () => {
        const start = currentSlide * 3;
        return testimonials.slice(start, start + 3);
    };

    return (
        <section id="testimonios-carousel" ref={sectionRef} className="py-16 bg-gradient-to-br from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <h2 className="font-bold text-gray-900 mb-4" style={{ fontSize: '60px', lineHeight: '1.1' }}>
                        Experiencias Reales
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Descubre por qué nuestros clientes eligen trabajar con nosotros
                    </p>
                </div>

                {/* Carousel Container */}
                <div className="relative overflow-hidden">
                    <div 
                        className="flex transition-transform duration-500 ease-in-out"
                        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                    >
                        {Array.from({ length: Math.ceil(testimonials.length / 3) }).map((_, slideIndex) => (
                            <div key={slideIndex} className="w-full flex-shrink-0">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {testimonials.slice(slideIndex * 3, slideIndex * 3 + 3).map((testimonial, index) => (
                                        <div
                                            key={testimonial.id}
                                            className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 relative overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                                            style={{ 
                                                transitionDelay: isVisible ? `${index * 150}ms` : '0s'
                                            }}
                                        >
                                            {/* Decorative element */}
                                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#25a86b]/10 to-transparent rounded-bl-3xl"></div>
                                            
                                            {/* Quote icon */}
                                            <div className="text-4xl text-[#25a86b]/20 mb-4">"</div>

                                            {/* Content */}
                                            <blockquote className="text-gray-700 text-sm leading-relaxed mb-6 italic relative z-10">
                                                {testimonial.content}
                                            </blockquote>

                                            {/* Rating */}
                                            <div className="flex justify-center mb-4">
                                                {[...Array(testimonial.rating)].map((_, i) => (
                                                    <span key={i} className="text-[#25a86b] text-lg mx-0.5">★</span>
                                                ))}
                                            </div>

                                            {/* Author */}
                                            <div className="text-center border-t border-gray-100 pt-4">
                                                {/* Avatar with initials */}
                                                <div className="w-12 h-12 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] rounded-full mx-auto mb-3 flex items-center justify-center shadow-md">
                                                    <span className="text-white font-bold text-sm">
                                                        {testimonial.name.split(' ').filter(n => n.length > 0).map(n => n[0]).join('')}
                                                    </span>
                                                </div>
                                                
                                                <h4 className="font-semibold text-gray-900 text-sm mb-1">
                                                    {testimonial.name}
                                                </h4>
                                                <p className="text-[#25a86b] font-medium text-xs mb-1">
                                                    {testimonial.position}
                                                </p>
                                                <p className="text-gray-500 text-xs">
                                                    {testimonial.company}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Navigation Controls */}
                <div className={`flex justify-center items-center space-x-6 mt-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '400ms' }}>
                    {/* Previous button */}
                    <button
                        onClick={prevSlide}
                        className="w-12 h-12 bg-[#25a86b] hover:bg-[#1a8a54] rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    {/* Slide indicators */}
                    <div className="flex space-x-2">
                        {Array.from({ length: Math.ceil(testimonials.length / 3) }).map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                    index === currentSlide
                                        ? 'bg-[#25a86b] scale-125'
                                        : 'bg-gray-300 hover:bg-[#25a86b]/50'
                                }`}
                            ></button>
                        ))}
                    </div>

                    {/* Next button */}
                    <button
                        onClick={nextSlide}
                        className="w-12 h-12 bg-[#25a86b] hover:bg-[#1a8a54] rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>

               
            </div>
        </section>
    );
};

export default TestimoniosCompactos;
