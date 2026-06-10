import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { trackPageView } from '../utils/analytics';
import Planes from '../components/sections/Planes';

const PlanesPage: React.FC = () => {
    const [isComparativeVisible, setIsComparativeVisible] = useState(false);
    const comparativeRef = useRef<HTMLElement>(null);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        trackPageView('/planes', 'DogmaCode - Planes y Precios');
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsComparativeVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (comparativeRef.current) {
            observer.observe(comparativeRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const handlePlanSelection = (planName: string) => {
        // Navegar a la página de contacto con el plan preseleccionado
        navigate('/contacto', {
            state: { selectedPlan: planName }
        });
        // Hacer scroll a la sección de contacto después de navegar
        setTimeout(() => {
            const contactoSection = document.getElementById('contacto');
            if (contactoSection) {
                contactoSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    const handleContactAction = () => {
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

    const handleWhatsAppAction = () => {
        // Abrir WhatsApp en una nueva ventana
        const whatsappNumber = '50247507745'; // Número actualizado de Guatemala
        const message = encodeURIComponent('¡Hola! Me interesa obtener más información sobre sus planes de páginas web.');
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
        window.open(whatsappUrl, '_blank');
    };

    const planComparison = [
        {
            feature: "Precio",
            emprendedor: "$250",
            basico: "$299",
            medio: "$449",
            avanzado: "$699",
            premium: "$999"
        },
        {
            feature: "Precio en quetzales",
            emprendedor: "≈ Q1,950",
            basico: "≈ Q2,330",
            medio: "≈ Q3,500",
            avanzado: "≈ Q5,450",
            premium: "≈ Q7,790"
        },
        {
            feature: "Número de páginas",
            emprendedor: "Hasta 3",
            basico: "Hasta 5",
            medio: "Hasta 8",
            avanzado: "Hasta 15",
            premium: "Ilimitadas"
        },
        {
            feature: "Diseño web profesional",
            emprendedor: "✓",
            basico: "✓",
            medio: "✓",
            avanzado: "✓",
            premium: "✓"
        },
        {
            feature: "Diseño responsive (móvil y tablet)",
            emprendedor: "✓",
            basico: "✓",
            medio: "✓",
            avanzado: "✓",
            premium: "✓"
        },
        {
            feature: "Formulario de contacto",
            emprendedor: "✓",
            basico: "✓",
            medio: "✓",
            avanzado: "✓",
            premium: "✓"
        },
        {
            feature: "Optimización SEO",
            emprendedor: "✓",
            basico: "✓",
            medio: "✓",
            avanzado: "✓",
            premium: "✓"
        },
        {
            feature: "1 año de hosting gratuito",
            emprendedor: "✓",
            basico: "✓",
            medio: "✓",
            avanzado: "✓",
            premium: "✓"
        },
        {
            feature: "Certificado SSL",
            emprendedor: "✓",
            basico: "✓",
            medio: "✓",
            avanzado: "✓",
            premium: "✓"
        },
        {
            feature: "Correos corporativos",
            emprendedor: "1 cuenta",
            basico: "1 cuenta",
            medio: "5 cuentas",
            avanzado: "15 cuentas",
            premium: "25 cuentas"
        },
        {
            feature: "Integración WhatsApp",
            emprendedor: "✗",
            basico: "✗",
            medio: "✓",
            avanzado: "✓",
            premium: "✓"
        },
        {
            feature: "Blog integrado",
            emprendedor: "✗",
            basico: "✗",
            medio: "✓",
            avanzado: "✓",
            premium: "✓"
        },
        {
            feature: "Galería de imágenes",
            emprendedor: "✗",
            basico: "✗",
            medio: "✓",
            avanzado: "✓",
            premium: "✓"
        },
        {
            feature: "Google Analytics",
            emprendedor: "✗",
            basico: "✗",
            medio: "✓",
            avanzado: "✓",
            premium: "✓"
        },
        {
            feature: "Tienda en línea",
            emprendedor: "✗",
            basico: "✗",
            medio: "✗",
            avanzado: "Hasta 50 productos",
            premium: "Productos ilimitados"
        },
        {
            feature: "Panel de administración",
            emprendedor: "✗",
            basico: "✗",
            medio: "✗",
            avanzado: "Profesional",
            premium: "Avanzado"
        },
        {
            feature: "Integración redes sociales",
            emprendedor: "✗",
            basico: "✗",
            medio: "✗",
            avanzado: "✓",
            premium: "✓"
        },
        {
            feature: "Sitio multilingüe",
            emprendedor: "✗",
            basico: "✗",
            medio: "✗",
            avanzado: "✗",
            premium: "✓"
        },
        {
            feature: "Soporte técnico",
            emprendedor: "Email",
            basico: "Email",
            medio: "Email + Chat",
            avanzado: "Email + Chat + Tel.",
            premium: "24/7 Dedicado"
        }
    ];

    return (
        <>
            <style>{`
                @keyframes fadeInUp {
                    0% {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fadeInUp {
                    animation: fadeInUp 0.8s ease-out forwards;
                }
            `}</style>
            <div className="min-h-screen bg-[#f2f2f2]">
                {/* Hero Banner */}
                <section className="relative py-32 bg-[#0b170b] overflow-hidden">
                    {/* Efectos de fondo */}
                    <div className="absolute inset-0">
                        {/* Símbolos de dinero y precio */}
                        <div className="absolute inset-0 opacity-20">
                            {[...Array(30)].map((_, i) => (
                                <div
                                    key={i}
                                    className="absolute text-[#25a86b] text-xs font-mono animate-pulse"
                                    style={{
                                        left: `${Math.random() * 100}%`,
                                        top: `${Math.random() * 100}%`,
                                        animationDelay: `${Math.random() * 3}s`,
                                        animationDuration: `${2 + Math.random() * 2}s`
                                    }}
                                >
                                    {(() => { const s = ['$', '€', '₹', '¥', '£', '%', '+', '=']; return s[Math.floor(Math.random() * s.length)]; })()}
                                </div>
                            ))}
                        </div>

                        {/* Círculos decorativos */}
                        <div className="absolute top-20 left-10 w-96 h-96 bg-[#25a86b]/5 rounded-full blur-3xl animate-pulse"></div>
                        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#25a86b]/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

                        {/* Grid pattern */}
                        <div className="absolute inset-0 opacity-5">
                            <div className="w-full h-full" style={{
                                backgroundImage: 'linear-gradient(#25a86b 1px, transparent 1px), linear-gradient(90deg, #25a86b 1px, transparent 1px)',
                                backgroundSize: '50px 50px'
                            }}></div>
                        </div>
                    </div>

                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center">


                            {/* Título principal */}
                            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 opacity-0 translate-y-8 animate-fadeInUp">
                                <span className="text-white">Planes y</span>
                                <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25a86b] to-[#1a8a54]">
                                    Precios
                                </span>
                            </h1>

                            {/* Descripción */}
                            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12 opacity-0 translate-y-8 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                                Encuentra el plan perfecto para hacer crecer tu negocio online con
                                <span className="text-[#25a86b] font-semibold"> soluciones profesionales</span> que
                                se adaptan a tus necesidades y presupuesto.
                            </p>

                            {/* Stats rápidas */}
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                                {[
                                    { number: '5+', label: 'Años de experiencia' },
                                    { number: '24/7', label: 'Soporte Técnico' },
                                    { number: '99.9%', label: 'Uptime Garantizado' }
                                ].map((stat, index) => (
                                    <div key={stat.label} className="group opacity-0 translate-y-8 animate-fadeInUp" style={{ animationDelay: `${(index + 1) * 0.1 + 0.4}s` }}>
                                        <div className="bg-[#1a1a1a]/30 backdrop-blur-lg rounded-2xl p-6 border border-[#25a86b]/20 hover:border-[#25a86b]/40 transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#25a86b]/20">
                                            <div className="text-3xl md:text-4xl font-bold text-[#25a86b] mb-2 group-hover:scale-110 transition-transform duration-300">
                                                {stat.number}
                                            </div>
                                            <div className="text-sm md:text-base text-gray-300 font-medium">
                                                {stat.label}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>


                        </div>
                    </div>
                </section>

                {/* Sección "¿Necesitas algo diferente?" — antes de los planes */}
                <section className="py-12 bg-white border-b border-gray-100">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <p className="text-lg text-gray-600 mb-2">
                            No existe el plan "universal". Por eso cada opción está diseñada para un tipo de proyecto distinto — con lo que necesita y sin lo que no.
                        </p>
                        <p className="text-base text-gray-500">
                            Si ninguno encaja perfectamente,{' '}
                            <button onClick={handleContactAction} className="text-[#25a86b] font-semibold hover:underline">
                                diseñamos uno a tu medida.
                            </button>
                        </p>
                    </div>
                </section>

                {/* Plans Section */}
                <Planes handlePlanSelection={handlePlanSelection} />

                {/* Comparison Table Section */}
                <section ref={comparativeRef} className="py-20 bg-gray-50">
                    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">

                        <div className={`text-center mb-14 transition-all duration-1000 ${isComparativeVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <h2 className="text-4xl md:text-5xl font-bold mb-4">
                                <span className="text-[#2f3240]">Comparativa</span>
                                <span className="block text-[#25a86b]">de Planes</span>
                            </h2>
                            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                                Todos los planes en una sola vista para que elijas sin dudas.
                            </p>
                        </div>

                        <div className={`overflow-x-auto transition-all duration-1000 ${isComparativeVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: isComparativeVisible ? '0.2s' : '0s' }}>
                            <div className="inline-block min-w-full align-middle">
                                <table className="w-full text-sm border-collapse">

                                    {/* ── CABECERA ── */}
                                    <thead>
                                        <tr className="border-b-2 border-gray-100">
                                            <th className="w-52 px-5 py-5 text-left bg-white" />

                                            <th className="px-4 py-5 text-center bg-white border-l border-gray-100">
                                                <span className="block text-[11px] font-bold text-[#25a86b] uppercase tracking-wider mb-2">Emprendedor</span>
                                                <span className="block text-xl font-black text-[#2f3240]">$250</span>
                                                <span className="block text-xs text-gray-400 mt-1">≈ Q1,950</span>
                                            </th>

                                            <th className="px-4 py-5 text-center bg-white border-l border-gray-100">
                                                <span className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Starter</span>
                                                <span className="block text-xl font-black text-[#2f3240]">$299</span>
                                                <span className="block text-xs text-gray-400 mt-1">≈ Q2,330</span>
                                            </th>

                                            <th className="px-4 py-5 text-center bg-white border-l border-gray-100">
                                                <span className="block text-[11px] font-bold text-blue-400 uppercase tracking-wider mb-2">Professional</span>
                                                <span className="block text-xl font-black text-[#2f3240]">$449</span>
                                                <span className="block text-xs text-gray-400 mt-1">≈ Q3,500</span>
                                            </th>

                                            <th className="px-4 py-5 text-center bg-white border-l border-gray-100">
                                                <span className="block text-[11px] font-bold text-[#25a86b] uppercase tracking-wider mb-2">Enterprise</span>
                                                <span className="block text-xl font-black text-[#2f3240]">$699</span>
                                                <span className="block text-xs text-gray-400 mt-1">≈ Q5,450</span>
                                            </th>

                                            <th className="px-4 py-5 text-center bg-white border-l border-gray-100">
                                                <span className="block text-[11px] font-bold text-yellow-500 uppercase tracking-wider mb-2">Ultimate</span>
                                                <span className="block text-xl font-black text-[#2f3240]">$999</span>
                                                <span className="block text-xs text-gray-400 mt-1">≈ Q7,790</span>
                                            </th>
                                        </tr>
                                    </thead>

                                    {/* ── FILAS ── */}
                                    <tbody className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                                        {planComparison
                                            .filter(r => r.feature !== 'Precio' && r.feature !== 'Precio en quetzales')
                                            .map((row, i, arr) => {
                                                const isLast = i === arr.length - 1;
                                                const isEven = i % 2 === 0;

                                                const Check = ({ enterprise = false }) => (
                                                    <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full ${enterprise ? 'bg-white/20' : 'bg-[#25a86b]/10'}`}>
                                                        <svg className={`w-4 h-4 ${enterprise ? 'text-white' : 'text-[#25a86b]'}`} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                        </svg>
                                                    </span>
                                                );

                                                const Dash = () => (
                                                    <span className="inline-block w-5 h-0.5 bg-gray-200 rounded-full mx-auto" />
                                                );

                                                const Val = ({ v, enterprise = false }: { v: string; enterprise?: boolean }) => {
                                                    if (v === '✓') return <Check enterprise={enterprise} />;
                                                    if (v === '✗') return <Dash />;
                                                    return <span className={`text-xs font-medium leading-tight ${enterprise ? 'text-white' : 'text-gray-600'}`}>{v}</span>;
                                                };

                                                return (
                                                    <tr key={row.feature} className={`${isEven ? 'bg-white' : 'bg-gray-50/60'} ${!isLast ? 'border-b border-gray-100' : ''} hover:bg-gray-50 transition-colors`}>
                                                        <td className="px-5 py-3.5 font-medium text-[#2f3240] text-xs">{row.feature}</td>
                                                        <td className="px-2 py-3.5 text-center border-l border-gray-100"><Val v={row.emprendedor} /></td>
                                                        <td className="px-2 py-3.5 text-center border-l border-gray-100"><Val v={row.basico} /></td>
                                                        <td className="px-2 py-3.5 text-center border-l border-gray-100"><Val v={row.medio} /></td>
                                                        <td className="px-2 py-3.5 text-center border-l border-gray-100"><Val v={row.avanzado} /></td>
                                                        <td className="px-2 py-3.5 text-center border-l border-gray-100"><Val v={row.premium} /></td>
                                                    </tr>
                                                );
                                            })}

                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <p className="text-center text-xs text-gray-400 mt-5">
                            * Todos los planes incluyen hosting gratuito el primer año. A partir del segundo año aplica costo de renovación anual.
                        </p>
                    </div>
                </section>


                {/* Call to Action Section */}
                <section className="bg-gradient-to-r from-[#25a86b] to-[#1a8a54] py-16">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            ¿Necesitas algo diferente?
                        </h2>
                        <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                            Contáctanos para crear un plan personalizado que se adapte perfectamente a las necesidades de tu negocio.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={handleContactAction}
                                className="bg-white text-[#25a86b] hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition-colors duration-300 cursor-pointer border-none focus:outline-none focus:ring-2 focus:ring-white/50"
                            >
                                <span className="flex items-center justify-center">
                                    <i className="fi fi-ss-envelope mr-2"></i>
                                    Solicitar Cotización
                                </span>
                            </button>
                            <button
                                onClick={handleWhatsAppAction}
                                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#25a86b] font-semibold px-8 py-3 rounded-lg transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/50"
                            >
                                <span className="flex items-center justify-center">
                                    <span className="mr-2">💬</span>
                                    WhatsApp
                                </span>
                            </button>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold mb-4">
                                <span className="text-[#2f3240]">Preguntas</span>
                                <span className="block text-[#25a86b]">Frecuentes</span>
                            </h2>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h3 className="text-xl font-semibold text-[#2f3240] mb-3">¿Qué incluye el hosting gratuito?</h3>
                                <p className="text-gray-600">El hosting incluye certificado SSL, copias de seguridad automáticas, soporte técnico y garantía de uptime del 99.9%. A partir del segundo año aplica un costo de renovación anual — contáctanos para conocer el valor exacto.</p>
                            </div>

                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h3 className="text-xl font-semibold text-[#2f3240] mb-3">¿Puedo cambiar de plan después?</h3>
                                <p className="text-gray-600">Sí, puedes actualizar tu plan en cualquier momento. Solo pagas la diferencia y obtienes todas las características adicionales. Tu sitio y contenido se mantienen intactos.</p>
                            </div>

                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h3 className="text-xl font-semibold text-[#2f3240] mb-3">¿Cuánto tiempo toma desarrollar mi sitio web?</h3>
                                <p className="text-gray-600">El tiempo varía según el proyecto: planes de entrada (7–10 días hábiles), planes intermedios (10–15 días hábiles), planes avanzados (15–25 días hábiles). Siempre acordamos el plazo antes de empezar.</p>
                            </div>

                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h3 className="text-xl font-semibold text-[#2f3240] mb-3">¿Qué necesito tener listo para empezar?</h3>
                                <p className="text-gray-600">En la primera reunión te guiamos sobre qué información necesitamos. Lo básico: logo, colores de marca, textos del negocio y algunas imágenes. Si no tienes todo, podemos trabajar con lo que tengas.</p>
                            </div>

                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h3 className="text-xl font-semibold text-[#2f3240] mb-3">¿Qué pasa si necesito cambios después del lanzamiento?</h3>
                                <p className="text-gray-600">Cada plan incluye un período de soporte post-lanzamiento. Después de ese período, puedes contratar actualizaciones o mantenimiento según lo que necesites.</p>
                            </div>

                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h3 className="text-xl font-semibold text-[#2f3240] mb-3">¿Puedo pagar en cuotas?</h3>
                                <p className="text-gray-600">Contáctanos para conocer las opciones de pago disponibles. Trabajamos con clientes en Guatemala y podemos adaptarnos a diferentes modalidades según el proyecto.</p>
                            </div>

                        </div>

                        <div className="text-center mt-12">
                            <button
                                onClick={handleContactAction}
                                className="bg-[#25a86b] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1a8a54] transform hover:scale-105 transition-all duration-300 shadow-lg"
                            >
                                ¿Tienes más preguntas? Contáctanos
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default PlanesPage;
