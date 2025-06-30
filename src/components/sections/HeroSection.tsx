import type React from 'react';

const HeroSection: React.FC = () => {
    return (<section id="inicio" className="pt-16 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40 lg:py-48 relative z-10">
            <div className="text-center animate-fade-in-up">
                <h1 className="text-5xl md:text-7xl font-bold text-[#2f3240] mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    Páginas Web
                    <span className="block text-[#24bd89]">
                        Profesionales
                    </span>
                </h1>
                <p className="text-xl text-[#2f3240] mb-8 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    Creamos páginas web modernas, elegantes y funcionales que impulsan tu negocio.
                    Diseños únicos y experiencias excepcionales para tus clientes.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                    <a href="#planes" className="bg-[#24bd89] text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover-scale transition-all text-center">
                        Ver Planes
                    </a>
                    <a href="#portafolio" className="border-2 border-[#24bd89] text-[#24bd89] px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#24bd89] hover:text-white hover-scale transition-all text-center">
                        Ver Portafolio
                    </a>
                </div>
            </div>
        </div>
    </section>
    );
};

export default HeroSection;
