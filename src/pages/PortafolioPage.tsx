import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { trackPageView } from '../utils/analytics';
import Portafolio from '../components/sections/Portafolio';

const PortafolioPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    useEffect(() => {
        trackPageView('/portafolio', 'DogmaCode - Portafolio de Proyectos');
        window.scrollTo(0, 0);
    }, []);

    const handleIniciarProyecto = () => {
        // Si ya estamos en la página de contacto, solo hacer scroll
        if (location.pathname === '/contacto') {
            const contactoSection = document.getElementById('contacto');
            if (contactoSection) {
                contactoSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            // Si estamos en otra página, navegar a contacto y luego hacer scroll
            navigate('/contacto');
            setTimeout(() => {
                const contactoSection = document.getElementById('contacto');
                if (contactoSection) {
                    contactoSection.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        }
    };

    const handleVerPlanes = () => {
        // Si ya estamos en la página de planes, solo hacer scroll
        if (location.pathname === '/planes') {
            const planesSection = document.getElementById('planes');
            if (planesSection) {
                planesSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            // Si estamos en otra página, navegar a planes y luego hacer scroll
            navigate('/planes');
            setTimeout(() => {
                const planesSection = document.getElementById('planes');
                if (planesSection) {
                    planesSection.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Banner */}
            <section className="relative bg-gradient-to-br from-[#2f3240] via-[#25a86b] to-[#1a8a54] text-white py-20 lg:py-32 overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full animate-pulse"></div>
                    <div className="absolute top-40 right-20 w-20 h-20 bg-white rounded-full animate-bounce"></div>
                    <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-white rounded-full animate-ping"></div>
                    <div className="absolute bottom-40 right-1/3 w-24 h-24 bg-white rounded-full animate-pulse"></div>
                </div>

                {/* Geometric Patterns */}
                <div className="absolute inset-0 opacity-5">
                    <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1000 1000">
                        <polygon points="100,100 200,50 300,100 200,150" fill="white" className="animate-pulse" />
                        <polygon points="700,200 800,150 900,200 800,250" fill="white" className="animate-bounce" />
                        <polygon points="150,600 250,550 350,600 250,650" fill="white" className="animate-ping" />
                        <polygon points="650,700 750,650 850,700 750,750" fill="white" className="animate-pulse" />
                    </svg>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="animate-fade-in-up">
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                            Nuestro
                            <span className="block bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                                Portafolio
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl lg:text-3xl mb-8 max-w-4xl mx-auto text-white/90 font-light">
                            Descubre los proyectos que han transformado negocios y llevado marcas al siguiente nivel
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <div className="flex items-center gap-2 text-lg">
                                <div className="w-3 h-3 bg-white/60 rounded-full animate-pulse"></div>
                                <span>50+ Proyectos Exitosos</span>
                            </div>
                            <div className="hidden sm:block w-px h-6 bg-white/60"></div>
                            <div className="flex items-center gap-2 text-lg">
                                <div className="w-3 h-3 bg-white/60 rounded-full animate-pulse"></div>
                                <span>100% Satisfacción del Cliente</span>
                            </div>
                            <div className="hidden sm:block w-px h-6 bg-white/60"></div>
                            <div className="flex items-center gap-2 text-lg">
                                <div className="w-3 h-3 bg-white/60 rounded-full animate-pulse"></div>
                                <span>Soluciones Innovadoras</span>
                            </div>
                        </div>
                    </div>

                    {/* Floating Cards Animation */}
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-1/4 left-10 w-20 h-20 bg-white/10 rounded-lg transform rotate-12 animate-float"></div>
                        <div className="absolute top-1/3 right-10 w-16 h-16 bg-white/10 rounded-lg transform -rotate-12 animate-float-delayed"></div>
                        <div className="absolute bottom-1/4 left-1/4 w-12 h-12 bg-white/10 rounded-lg transform rotate-45 animate-float"></div>
                        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-white/10 rounded-lg transform -rotate-6 animate-float-delayed"></div>
                    </div>
                </div>

             
            </section>

            {/* Portfolio Section */}
            <Portafolio />

            {/* Testimonios de clientes */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="text-[#2f3240]">Lo que dicen</span>
                            <span className="block text-[#25a86b]">nuestros clientes</span>
                        </h2>
                        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                            Resultados reales de negocios que confiaron en DogmaCode para su presencia digital.
                        </p>
                        <div className="w-24 h-1 bg-[#25a86b] mx-auto mt-6 rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                quote: "DogmaCode transformó por completo la presencia digital de nuestra clínica. Las citas online aumentaron un 400% en los primeros tres meses. El equipo fue profesional, puntual y siempre disponible.",
                                name: "Dra. Andrea Morales",
                                role: "Directora Médica",
                                company: "Vitalis Clinic Health Hub",
                                avatar: "AM",
                                color: "from-[#25a86b] to-[#1a8a54]",
                                rating: 5
                            },
                            {
                                quote: "Necesitábamos una plataforma educativa robusta y la entregaron en tiempo récord. La experiencia de nuestros estudiantes mejoró notablemente y la tasa de finalización de cursos subió al 92%.",
                                name: "Prof. Carlos Estrada",
                                role: "Director Académico",
                                company: "Armonía Edu",
                                avatar: "CE",
                                color: "from-blue-500 to-blue-600",
                                rating: 5
                            },
                            {
                                quote: "Desde que lanzamos la tienda con DogmaCode, nuestras ventas crecieron un 450%. El diseño es impecable y el sistema de inventario nos ahorra horas de trabajo cada semana.",
                                name: "Roberto Fuentes",
                                role: "Fundador",
                                company: "Enigma Vape Luxe",
                                avatar: "RF",
                                color: "from-purple-500 to-purple-600",
                                rating: 5
                            },
                            {
                                quote: "El sistema ERP que desarrollaron para nosotros centralizó todos nuestros procesos. Pasamos de manejar todo en hojas de cálculo a tener visibilidad total del negocio en tiempo real.",
                                name: "Ing. Patricia Vásquez",
                                role: "Gerente de Operaciones",
                                company: "Nova ERP Solutions",
                                avatar: "PV",
                                color: "from-orange-500 to-orange-600",
                                rating: 5
                            },
                            {
                                quote: "Nuestro spa necesitaba una imagen premium y DogmaCode lo logró. Las reservas online se dispararon un 280% y los clientes siempre comentan lo fácil que es agendar su cita.",
                                name: "Valentina Cruz",
                                role: "Propietaria",
                                company: "Lunaris Beauty Glow",
                                avatar: "VC",
                                color: "from-pink-500 to-pink-600",
                                rating: 5
                            },
                            {
                                quote: "Trabajar con DogmaCode fue una experiencia excelente de principio a fin. Cumplieron cada plazo, explicaron cada decisión y el resultado superó nuestras expectativas.",
                                name: "Chef Marco Aldana",
                                role: "Chef & Propietario",
                                company: "Sabores del Alma",
                                avatar: "MA",
                                color: "from-yellow-500 to-yellow-600",
                                rating: 5
                            }
                        ].map((t, i) => (
                            <div
                                key={i}
                                className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                            >
                                {/* Estrellas */}
                                <div className="flex gap-1 mb-5">
                                    {[...Array(t.rating)].map((_, s) => (
                                        <svg key={s} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>

                                {/* Cita */}
                                <blockquote className="text-gray-600 text-sm leading-relaxed mb-6 relative">
                                    <span className="text-[#25a86b] text-4xl font-serif leading-none absolute -top-2 -left-1 opacity-30">"</span>
                                    <span className="relative z-10 pl-4">{t.quote}</span>
                                </blockquote>

                                {/* Autor */}
                                <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                                    <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                                        {t.avatar}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-[#2f3240] text-sm">{t.name}</div>
                                        <div className="text-gray-400 text-xs">{t.role} · {t.company}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="bg-gradient-to-r from-[#25a86b] to-[#1a8a54] py-16">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        ¿Listo para tu próximo proyecto?
                    </h2>
                    <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                        Únete a nuestros clientes satisfechos y transforma tu negocio con una solución web profesional.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={handleIniciarProyecto}
                            className="bg-white text-[#25a86b] hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition-colors duration-300 cursor-pointer border-none focus:outline-none focus:ring-2 focus:ring-white/50"
                        >
                            <span className="flex items-center justify-center">
                                <i className="fi fi-ss-rocket mr-2"></i>
                                Iniciar Proyecto
                            </span>
                        </button>
                        <button
                            onClick={handleVerPlanes}
                            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#25a86b] font-semibold px-8 py-3 rounded-lg transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/50"
                        >
                            <span className="flex items-center justify-center">
                                <i className="fi fi-ss-layers mr-2"></i>
                                Ver Planes
                            </span>
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PortafolioPage;
