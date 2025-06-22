import type React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-white text-[#2f3240] py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-2xl font-bold text-[#2f3240] mb-4">
                            WebCreator Pro
                        </h3>
                        <p className="text-[#2f3240] mb-4">
                            Creamos páginas web profesionales que impulsan tu negocio al siguiente nivel.
                        </p>
                        <div className="flex space-x-4">
                            <span className="w-8 h-8 bg-[#24bd89] text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-[#1fa876]">f</span>
                            <span className="w-8 h-8 bg-[#24bd89] text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-[#1fa876]">t</span>
                            <span className="w-8 h-8 bg-[#24bd89] text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-[#1fa876]">in</span>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-[#2f3240]">Servicios</h4>
                        <ul className="space-y-2 text-[#2f3240]">
                            <li><a href="#servicios" className="hover:text-[#24bd89] transition-colors">Diseño Web</a></li>
                            <li><a href="#servicios" className="hover:text-[#24bd89] transition-colors">Desarrollo</a></li>
                            <li><a href="#servicios" className="hover:text-[#24bd89] transition-colors">E-commerce</a></li>
                            <li><a href="#servicios" className="hover:text-[#24bd89] transition-colors">SEO</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-[#2f3240]">Empresa</h4>
                        <ul className="space-y-2 text-[#2f3240]">
                            <li><a href="#sobre-nosotros" className="hover:text-[#24bd89] transition-colors">Sobre Nosotros</a></li>
                            <li><a href="#portafolio" className="hover:text-[#24bd89] transition-colors">Portafolio</a></li>
                            <li><a href="#inicio" className="hover:text-[#24bd89] transition-colors">Testimonios</a></li>
                            <li><a href="#contacto" className="hover:text-[#24bd89] transition-colors">Contacto</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-[#2f3240]">Contacto</h4>
                        <ul className="space-y-2 text-[#2f3240]">
                            <li>📧 info@webcreatorpro.com</li>
                            <li>📱 +1 (555) 123-4567</li>
                            <li>📍 123 Web Street, Digital City</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-300 mt-8 pt-8 text-center text-[#2f3240]">
                    <p>&copy; 2025 WebCreator Pro. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
