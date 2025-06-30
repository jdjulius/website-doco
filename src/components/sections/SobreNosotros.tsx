import type React from 'react';

const SobreNosotros: React.FC = () => {
    return (
        <section id="sobre-nosotros" className="py-20 bg-[#2f3240]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">                <div className="text-center mb-16">
                <h2 className="text-4xl md:text-6xl font-bold mb-4">
                    <span className="text-white">Sobre</span>
                    <span className="block text-[#24bd89]">Nosotros</span>
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                    Somos un equipo apasionado de diseñadores y desarrolladores web comprometidos
                    con crear soluciones digitales excepcionales.
                </p>
            </div><div className="grid md:grid-cols-3 gap-8">
                    <div className="text-center p-6">
                        <div className="w-20 h-20  rounded-full flex items-center justify-center mx-auto mb-4">
                            <img
                                src="/disenio.png"
                                alt="Diseño Creativo"
                                className="w-20 h-20 object-contain"
                            />
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-white">Diseño Creativo</h3>
                        <p className="text-gray-300">Diseños únicos y modernos que reflejan la personalidad de tu marca</p>
                    </div>
                    <div className="text-center p-6">
                        <div className="w-20 h-20  rounded-full flex items-center justify-center mx-auto mb-4">
                            <img
                                src="/rendimiento.png"
                                alt="Diseño Creativo"
                                className="w-20 h-20 object-contain"
                            />
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-white">Alto Rendimiento</h3>
                        <p className="text-gray-300">Sitios web rápidos y optimizados para una excelente experiencia de usuario</p>
                    </div>
                    <div className="text-center p-6">
                        <div className="w-20 h-20  rounded-full flex items-center justify-center mx-auto mb-4">
                            <img
                                src="/responsive.png"
                                alt="Diseño Creativo"
                                className="w-20 h-20 object-contain"
                            />
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-white">Responsive</h3>
                        <p className="text-gray-300">Perfecta adaptación a todos los dispositivos y tamaños de pantalla</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SobreNosotros;
