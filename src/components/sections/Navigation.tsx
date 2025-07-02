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

    return (
        <nav className="bg-white shadow-lg fixed w-full z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-28">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-3">
                            <img
                                src="/logo-dcode.png"
                                alt="Dogma Code Logo"
                                className="h-20 w-auto object-contain hover:scale-105 transition-transform duration-200"
                            />
                            <div className="flex flex-col">
                                <h1 className="text-3xl font-bold leading-tight">
                                    <span className="text-[#bbbbbbb]">Dogma</span>
                                    <span className="text-[#24bd89]">Code</span>
                                </h1>
                                <span className="text-base text-gray-500 leading-none hidden sm:block">Web Solutions</span>
                            </div>
                        </Link>
                    </div>                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
                        {location.pathname === '/' ? (
                            <>
                                <a href="#inicio" className="text-[#2f3240] hover:text-[#24bd89] transition-colors text-sm lg:text-base">Inicio</a>
                                <Link to="/nosotros" className="text-[#2f3240] hover:text-[#24bd89] transition-colors text-sm lg:text-base">Nosotros</Link>
                                <Link to="/tecnologia" className="text-[#2f3240] hover:text-[#24bd89] transition-colors text-sm lg:text-base">Tecnología</Link>
                                <a href="#portafolio" className="text-[#2f3240] hover:text-[#24bd89] transition-colors text-sm lg:text-base">Portafolio</a>
                                <a href="#servicios" className="text-[#2f3240] hover:text-[#24bd89] transition-colors text-sm lg:text-base">Servicios</a>
                                <a href="#nuestro-proceso" className="text-[#2f3240] hover:text-[#24bd89] transition-colors text-sm lg:text-base">Proceso</a>
                                <a href="#planes" className="text-[#2f3240] hover:text-[#24bd89] transition-colors text-sm lg:text-base">Planes</a>
                                <a href="#contacto" className="bg-[#24bd89] text-white px-4 lg:px-6 py-2 rounded-full hover:shadow-lg transition-all text-sm lg:text-base">
                                    Contacto
                                </a>
                            </>
                        ) : (
                            <>
                                <Link to="/" className="text-[#2f3240] hover:text-[#24bd89] transition-colors text-sm lg:text-base">Inicio</Link>
                                <Link to="/nosotros" className={`transition-colors text-sm lg:text-base ${location.pathname === '/nosotros' ? 'text-[#24bd89] font-medium' : 'text-[#2f3240] hover:text-[#24bd89]'}`}>Nosotros</Link>
                                <Link to="/tecnologia" className={`transition-colors text-sm lg:text-base ${location.pathname === '/tecnologia' ? 'text-[#24bd89] font-medium' : 'text-[#2f3240] hover:text-[#24bd89]'}`}>Tecnología</Link>
                                <Link to="/#portafolio" className="text-[#2f3240] hover:text-[#24bd89] transition-colors text-sm lg:text-base">Portafolio</Link>
                                <Link to="/#servicios" className="text-[#2f3240] hover:text-[#24bd89] transition-colors text-sm lg:text-base">Servicios</Link>
                                <Link to="/#nuestro-proceso" className="text-[#2f3240] hover:text-[#24bd89] transition-colors text-sm lg:text-base">Proceso</Link>
                                <Link to="/#planes" className="text-[#2f3240] hover:text-[#24bd89] transition-colors text-sm lg:text-base">Planes</Link>
                                <Link to="/#contacto" className="bg-[#24bd89] text-white px-4 lg:px-6 py-2 rounded-full hover:shadow-lg transition-all text-sm lg:text-base">
                                    Contacto
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={toggleMenu}
                            className="text-[#2f3240] hover:text-[#24bd89] focus:outline-none focus:text-[#24bd89] transition-colors"
                            aria-label="Toggle menu"
                        >
                            <svg
                                className="h-6 w-6"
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
                </div>                {/* Mobile Menu */}
                <div className={`md:hidden transition-all duration-300 ease-in-out ${isMenuOpen
                    ? 'max-h-screen opacity-100'
                    : 'max-h-0 opacity-0'
                    } overflow-hidden`}>                    <div className="px-2 pt-2 pb-4 space-y-1 bg-white border-t border-gray-200">
                        {location.pathname === '/' ? (
                            <>
                                <a
                                    href="#inicio"
                                    onClick={closeMenu}
                                    className="block px-3 py-2 text-[#2f3240] hover:text-[#24bd89] hover:bg-gray-50 rounded-md transition-colors"
                                >
                                    Inicio
                                </a>
                                <Link
                                    to="/nosotros"
                                    onClick={closeMenu}
                                    className="block px-3 py-2 text-[#2f3240] hover:text-[#24bd89] hover:bg-gray-50 rounded-md transition-colors"
                                >
                                    Nosotros
                                </Link>
                                <Link
                                    to="/tecnologia"
                                    onClick={closeMenu}
                                    className="block px-3 py-2 text-[#2f3240] hover:text-[#24bd89] hover:bg-gray-50 rounded-md transition-colors"
                                >
                                    Tecnología
                                </Link>
                                <a
                                    href="#portafolio"
                                    onClick={closeMenu}
                                    className="block px-3 py-2 text-[#2f3240] hover:text-[#24bd89] hover:bg-gray-50 rounded-md transition-colors"
                                >
                                    Portafolio
                                </a>
                                <a
                                    href="#servicios"
                                    onClick={closeMenu}
                                    className="block px-3 py-2 text-[#2f3240] hover:text-[#24bd89] hover:bg-gray-50 rounded-md transition-colors"
                                >
                                    Servicios
                                </a>
                                <a
                                    href="#nuestro-proceso"
                                    onClick={closeMenu}
                                    className="block px-3 py-2 text-[#2f3240] hover:text-[#24bd89] hover:bg-gray-50 rounded-md transition-colors"
                                >
                                    Proceso
                                </a>
                                <a
                                    href="#planes"
                                    onClick={closeMenu}
                                    className="block px-3 py-2 text-[#2f3240] hover:text-[#24bd89] hover:bg-gray-50 rounded-md transition-colors"
                                >
                                    Planes
                                </a>
                                <a
                                    href="#contacto"
                                    onClick={closeMenu}
                                    className="block mx-3 mt-4 mb-2 px-4 py-3 bg-[#24bd89] text-white text-center rounded-full hover:bg-[#1fa876] hover:shadow-lg transition-all font-medium"
                                >
                                    Contacto
                                </a>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/"
                                    onClick={closeMenu}
                                    className="block px-3 py-2 text-[#2f3240] hover:text-[#24bd89] hover:bg-gray-50 rounded-md transition-colors"
                                >
                                    Inicio
                                </Link>
                                <Link
                                    to="/nosotros"
                                    onClick={closeMenu}
                                    className={`block px-3 py-2 hover:bg-gray-50 rounded-md transition-colors ${location.pathname === '/nosotros' ? 'text-[#24bd89] font-medium bg-gray-50' : 'text-[#2f3240] hover:text-[#24bd89]'}`}
                                >
                                    Nosotros
                                </Link>
                                <Link
                                    to="/tecnologia"
                                    onClick={closeMenu}
                                    className={`block px-3 py-2 hover:bg-gray-50 rounded-md transition-colors ${location.pathname === '/tecnologia' ? 'text-[#24bd89] font-medium bg-gray-50' : 'text-[#2f3240] hover:text-[#24bd89]'}`}
                                >
                                    Tecnología
                                </Link>
                                <Link
                                    to="/#portafolio"
                                    onClick={closeMenu}
                                    className="block px-3 py-2 text-[#2f3240] hover:text-[#24bd89] hover:bg-gray-50 rounded-md transition-colors"
                                >
                                    Portafolio
                                </Link>
                                <Link
                                    to="/#servicios"
                                    onClick={closeMenu}
                                    className="block px-3 py-2 text-[#2f3240] hover:text-[#24bd89] hover:bg-gray-50 rounded-md transition-colors"
                                >
                                    Servicios
                                </Link>
                                <Link
                                    to="/#nuestro-proceso"
                                    onClick={closeMenu}
                                    className="block px-3 py-2 text-[#2f3240] hover:text-[#24bd89] hover:bg-gray-50 rounded-md transition-colors"
                                >
                                    Proceso
                                </Link>
                                <Link
                                    to="/#planes"
                                    onClick={closeMenu}
                                    className="block px-3 py-2 text-[#2f3240] hover:text-[#24bd89] hover:bg-gray-50 rounded-md transition-colors"
                                >
                                    Planes
                                </Link>
                                <Link
                                    to="/#contacto"
                                    onClick={closeMenu}
                                    className="block mx-3 mt-4 mb-2 px-4 py-3 bg-[#24bd89] text-white text-center rounded-full hover:bg-[#1fa876] hover:shadow-lg transition-all font-medium"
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
