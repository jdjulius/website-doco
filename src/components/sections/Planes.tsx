import type React from 'react';

interface PlanesProps {
    handlePlanSelection: (planName: string) => void;
}

const Planes: React.FC<PlanesProps> = ({ handlePlanSelection }) => {
    return (
        <section id="planes" className="py-20 bg-[#2f3240]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">                <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    <span className="text-white">Planes de</span>
                    <span className="block text-[#24bd89]">Páginas Web</span>
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                    Elige el plan perfecto para tu negocio. Todos incluyen diseño profesional y hosting
                </p>
            </div>                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                    {/* Plan Básico */}
                    <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-[#24bd89] transition-colors flex flex-col">
                        <div className="text-center flex-1">
                            <h3 className="text-2xl font-bold text-[#2f3240] mb-2">Plan Básico</h3>
                            <div className="text-4xl font-bold text-[#24bd89] mb-6">
                                $299
                                <span className="text-lg text-gray-500 font-normal">/único pago</span>
                            </div>
                            <ul className="text-left space-y-3 mb-8">
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Diseño web profesional
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Hasta 5 páginas
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Responsive (móvil/tablet)
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Formulario de contacto
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Optimización SEO básica
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Hosting gratuito 1 año
                                </li>
                            </ul>
                        </div>
                        <button
                            onClick={() => handlePlanSelection('Plan Básico')}
                            className="w-full bg-[#24bd89] text-white py-3 rounded-lg font-semibold hover:bg-[#1fa876] transition-colors mt-auto"
                        >
                            Elegir Plan Básico
                        </button>
                    </div>

                    {/* Plan Medio */}
                    <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-[#24bd89] transition-colors flex flex-col">
                        <div className="text-center flex-1">
                            <h3 className="text-2xl font-bold text-[#2f3240] mb-2">Plan Medio</h3>
                            <div className="text-4xl font-bold text-[#24bd89] mb-6">
                                $449
                                <span className="text-lg text-gray-500 font-normal">/único pago</span>
                            </div>
                            <ul className="text-left space-y-3 mb-8">
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Todo lo del Plan Básico
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Hasta 8 páginas
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Blog básico integrado
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Galería de imágenes
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Integración Google Analytics
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Chat en vivo básico
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Optimización SEO avanzada
                                </li>
                            </ul>
                        </div>
                        <button
                            onClick={() => handlePlanSelection('Plan Medio')}
                            className="w-full bg-[#24bd89] text-white py-3 rounded-lg font-semibold hover:bg-[#1fa876] transition-colors mt-auto"
                        >
                            Elegir Plan Medio
                        </button>
                    </div>

                    {/* Plan Avanzado - Más Popular */}
                    <div className="bg-[#24bd89] text-white rounded-xl p-8 relative flex flex-col">
                        <div className="absolute -top-3 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                            Más Popular
                        </div>
                        <div className="text-center flex-1">
                            <h3 className="text-2xl font-bold mb-2">Plan Avanzado</h3>
                            <div className="text-4xl font-bold mb-6">
                                $599
                                <span className="text-lg opacity-80 font-normal">/único pago</span>
                            </div>
                            <ul className="text-left space-y-3 mb-8">
                                <li className="flex items-center">
                                    <span className="text-green-300 mr-2">✓</span>
                                    Todo lo del Plan Medio
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-300 mr-2">✓</span>
                                    Hasta 12 páginas
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-300 mr-2">✓</span>
                                    Blog avanzado con categorías
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-300 mr-2">✓</span>
                                    E-commerce básico (hasta 30 productos)
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-300 mr-2">✓</span>
                                    Integración redes sociales
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-300 mr-2">✓</span>
                                    Sistema de reservas/citas
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-300 mr-2">✓</span>
                                    Soporte prioritario
                                </li>
                            </ul>
                        </div>
                        <button
                            onClick={() => handlePlanSelection('Plan Avanzado')}
                            className="w-full bg-white text-[#24bd89] py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors mt-auto"
                        >
                            Elegir Plan Avanzado
                        </button>
                    </div>

                    {/* Plan Premium */}
                    <div className="bg-white border-2 border-gray-300 rounded-xl p-8 hover:border-[#24bd89] transition-colors flex flex-col">
                        <div className="text-center flex-1">
                            <h3 className="text-2xl font-bold text-[#2f3240] mb-2">Plan Premium</h3>
                            <div className="text-4xl font-bold text-[#24bd89] mb-6">
                                $799
                                <span className="text-lg text-gray-500 font-normal">/único pago</span>
                            </div>
                            <ul className="text-left space-y-3 mb-8">
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Todo lo del Plan Avanzado
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Páginas ilimitadas
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    E-commerce completo (productos ilimitados)
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Panel de administración avanzado
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Múltiples idiomas
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    API personalizada
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    Soporte 24/7 dedicado
                                </li>
                            </ul>
                        </div>
                        <button
                            onClick={() => handlePlanSelection('Plan Premium')}
                            className="w-full bg-[#24bd89] text-white py-3 rounded-lg font-semibold hover:bg-[#1fa876] transition-colors mt-auto"
                        >
                            Elegir Plan Premium
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Planes;
