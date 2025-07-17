import type React from 'react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const handleScrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <nav className="bg-white/95 backdrop-blur-lg border-b border-gray-100 fixed w-full z-50 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Modern Logo */}
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className="relative">
                                <img
                                    src="/logo-dcode.png"
                                    alt="Dogma Code Logo"
                                    className="h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-[#25a86b]/20 to-[#1a8a54]/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
                            </div>
                            <div className="flex flex-col">
                                <h1 className="text-2xl font-bold leading-tight">
                                    <span className="text-[#2f3240]">Dogma</span>
                                    <span className="text-[#25a86b]">Code</span>
                                </h1>
                                <span className="text-sm text-gray-500 leading-none hidden sm:block font-medium">Web Solutions</span>
                            </div>
                        </Link>
                    </div>

                    {/* Modern Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {location.pathname === '/' ? (
                            <>
                                <a href="#inicio" className="px-4 py-2 text-[#25a86b] bg-[#25a86b]/10 rounded-lg transition-all duration-200 font-medium">
                                    Inicio
                                </a>
                                <Link 
                                    to="/nosotros" 
                                    onClick={handleScrollToTop} 
                                    className="px-4 py-2 text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium"
                                >
                                    Nosotros
                                </Link>
                                <Link 
                                    to="/portafolio" 
                                    onClick={handleScrollToTop} 
                                    className="px-4 py-2 text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium"
                                >
                                    Portafolio
                                </Link>
                                <Link 
                                    to="/planes" 
                                    onClick={handleScrollToTop} 
                                    className="px-4 py-2 text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium"
                                >
                                    Planes
                                </Link>
                                <Link 
                                    to="/emprendedores" 
                                    onClick={handleScrollToTop} 
                                    className="px-4 py-2 text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium"
                                >
                                    Emprendedores
                                </Link>
                                <Link 
                                    to="/contacto" 
                                    onClick={handleScrollToTop} 
                                    className="ml-4 px-6 py-2.5 bg-gradient-to-r from-[#25a86b] to-[#1a8a54] text-white rounded-xl hover:from-[#1a8a54] hover:to-[#25a86b] hover:shadow-lg hover:shadow-[#25a86b]/25 transform hover:-translate-y-0.5 transition-all duration-300 font-semibold"
                                >
                                    Contacto
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link 
                                    to="/" 
                                    onClick={handleScrollToTop} 
                                    className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium ${location.pathname === '/' ? 'text-[#25a86b] bg-[#25a86b]/10' : 'text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50'}`}
                                >
                                    Inicio
                                </Link>
                                <Link 
                                    to="/nosotros" 
                                    onClick={handleScrollToTop} 
                                    className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium ${location.pathname === '/nosotros' ? 'text-[#25a86b] bg-[#25a86b]/10' : 'text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50'}`}
                                >
                                    Nosotros
                                </Link>
                                <Link 
                                    to="/portafolio" 
                                    onClick={handleScrollToTop} 
                                    className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium ${location.pathname === '/portafolio' ? 'text-[#25a86b] bg-[#25a86b]/10' : 'text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50'}`}
                                >
                                    Portafolio
                                </Link>
                                <Link 
                                    to="/planes" 
                                    onClick={handleScrollToTop} 
                                    className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium ${location.pathname === '/planes' ? 'text-[#25a86b] bg-[#25a86b]/10' : 'text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50'}`}
                                >
                                    Planes
                                </Link>
                                <Link 
                                    to="/emprendedores" 
                                    onClick={handleScrollToTop} 
                                    className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium ${location.pathname === '/emprendedores' ? 'text-[#25a86b] bg-[#25a86b]/10' : 'text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50'}`}
                                >
                                    Emprendedores
                                </Link>
                                <Link 
                                    to="/contacto" 
                                    onClick={handleScrollToTop} 
                                    className={`ml-4 px-6 py-2.5 rounded-xl transition-all duration-300 font-semibold transform hover:-translate-y-0.5 hover:shadow-lg ${location.pathname === '/contacto' ? 'bg-gradient-to-r from-[#1a8a54] to-[#25a86b] text-white hover:shadow-[#25a86b]/25' : 'bg-gradient-to-r from-[#25a86b] to-[#1a8a54] text-white hover:from-[#1a8a54] hover:to-[#25a86b] hover:shadow-[#25a86b]/25'}`}
                                >
                                    Contacto
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Modern Mobile Menu Button */}
                    <div className="lg:hidden flex items-center">
                        <button
                            onClick={toggleMenu}
                            className="p-2 rounded-lg text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50 focus:outline-none focus:bg-gray-50 transition-all duration-200"
                            aria-label="Toggle menu"
                        >
                            <svg
                                className="h-6 w-6 transition-transform duration-200"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                {isMenuOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Modern Mobile Menu */}
                <div className={`lg:hidden transition-all duration-300 ease-in-out ${isMenuOpen
                    ? 'max-h-screen opacity-100 pb-6'
                    : 'max-h-0 opacity-0 overflow-hidden'
                }`}>
                    <div className="pt-4 space-y-2">
                        {location.pathname === '/' ? (
                            <>
                                <a
                                    href="#inicio"
                                    onClick={closeMenu}
                                    className="block px-4 py-3 text-[#25a86b] bg-[#25a86b]/10 rounded-lg transition-all duration-200 font-medium"
                                >
                                    Inicio
                                </a>
                                <Link
                                    to="/nosotros"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className="block px-4 py-3 text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium"
                                >
                                    Nosotros
                                </Link>
                                <Link
                                    to="/portafolio"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className="block px-4 py-3 text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium"
                                >
                                    Portafolio
                                </Link>
                                <a
                                    href="#servicios"
                                    onClick={closeMenu}
                                    className="block px-4 py-3 text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium"
                                >
                                    Servicios
                                </a>
                                <a
                                    href="#nuestro-proceso"
                                    onClick={closeMenu}
                                    className="block px-4 py-3 text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium"
                                >
                                    Proceso
                                </a>
                                <Link
                                    to="/planes"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className="block px-4 py-3 text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium"
                                >
                                    Planes
                                </Link>
                                <Link
                                    to="/emprendedores"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className="block px-4 py-3 text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium"
                                >
                                    Emprendedores
                                </Link>
                                <Link
                                    to="/contacto"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className="block mx-2 mt-4 px-6 py-3 bg-gradient-to-r from-[#25a86b] to-[#1a8a54] text-white text-center rounded-xl hover:from-[#1a8a54] hover:to-[#25a86b] hover:shadow-lg transition-all duration-300 font-semibold"
                                >
                                    Contacto
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className={`block px-4 py-3 rounded-lg transition-all duration-200 font-medium ${location.pathname === '/' ? 'text-[#25a86b] bg-[#25a86b]/10' : 'text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50'}`}
                                >
                                    Inicio
                                </Link>
                                <Link
                                    to="/nosotros"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className={`block px-4 py-3 rounded-lg transition-all duration-200 font-medium ${location.pathname === '/nosotros' ? 'text-[#25a86b] bg-[#25a86b]/10' : 'text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50'}`}
                                >
                                    Nosotros
                                </Link>
                                <Link
                                    to="/portafolio"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className={`block px-4 py-3 rounded-lg transition-all duration-200 font-medium ${location.pathname === '/portafolio' ? 'text-[#25a86b] bg-[#25a86b]/10' : 'text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50'}`}
                                >
                                    Portafolio
                                </Link>
                                <Link
                                    to="/#servicios"
                                    onClick={closeMenu}
                                    className="block px-4 py-3 text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium"
                                >
                                    Servicios
                                </Link>
                                <Link
                                    to="/#nuestro-proceso"
                                    onClick={closeMenu}
                                    className="block px-4 py-3 text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium"
                                >
                                    Proceso
                                </Link>
                                <Link
                                    to="/planes"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className={`block px-4 py-3 rounded-lg transition-all duration-200 font-medium ${location.pathname === '/planes' ? 'text-[#25a86b] bg-[#25a86b]/10' : 'text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50'}`}
                                >
                                    Planes
                                </Link>
                                <Link
                                    to="/emprendedores"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className={`block px-4 py-3 rounded-lg transition-all duration-200 font-medium ${location.pathname === '/emprendedores' ? 'text-[#25a86b] bg-[#25a86b]/10' : 'text-[#2f3240] hover:text-[#25a86b] hover:bg-gray-50'}`}
                                >
                                    Emprendedores
                                </Link>
                                <Link
                                    to="/contacto"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className={`block mx-2 mt-4 px-6 py-3 text-white text-center rounded-xl transition-all duration-300 font-semibold ${location.pathname === '/contacto' ? 'bg-gradient-to-r from-[#1a8a54] to-[#25a86b] hover:shadow-lg' : 'bg-gradient-to-r from-[#25a86b] to-[#1a8a54] hover:from-[#1a8a54] hover:to-[#25a86b] hover:shadow-lg'}`}
                                >
                                    Contacto
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
