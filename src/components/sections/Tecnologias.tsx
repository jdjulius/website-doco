import type React from 'react';

const Tecnologias: React.FC = () => {
    return (
        <section id="tecnologias" className="pt-0 pb-5 bg-[#2f3240] -mt-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 pt-12">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Tecnologías que manejamos</h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Somos un equipo apasionado de diseñadores y desarrolladores web comprometidos
                        con crear soluciones digitales excepcionales.
                    </p>
                </div>
                <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
                    <div className="flex items-center space-x-2">
                        <span className="text-3xl">⚛️</span>
                        <span className="text-2xl font-medium text-white">React</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="text-3xl">🔷</span>
                        <span className="text-2xl font-medium text-white">WordPress</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="text-3xl">🎨</span>
                        <span className="text-2xl font-medium text-white">Figma</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="text-3xl">⚡</span>
                        <span className="text-2xl font-medium text-white">Next.js</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="text-3xl">💨</span>
                        <span className="text-2xl font-medium text-white">Tailwind</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="text-3xl">🛍️</span>
                        <span className="text-2xl font-medium text-white">Shopify</span>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="text-center">
                    <a
                        href="#contacto"
                        className="bg-[#24bd89] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#1fa876] hover:shadow-xl transition-all inline-block"
                    >
                        Obtener Cotización Gratuita
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Tecnologias;
