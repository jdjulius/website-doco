import type React from 'react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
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

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Check if current page should have white background
    const shouldHaveWhiteBackground = ['/portafolio', '/planes', '/emprendedores'].includes(location.pathname);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${shouldHaveWhiteBackground
            ? 'bg-white backdrop-blur-xl border-b border-gray-200/60 shadow-lg shadow-black/5'
            : scrolled
                ? 'bg-white/90 backdrop-blur-xl border-b border-gray-200/60 shadow-lg shadow-black/5'
                : 'bg-white/70 backdrop-blur-lg border-b border-transparent'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`flex justify-between items-center transition-all duration-500 ${scrolled ? 'h-16' : 'h-20'
                    }`}>
                    {/* Ultra Modern Logo */}
                    <div className="flex items-center">
                        <Link to="/" onClick={handleScrollToTop} className="flex items-center space-x-3 group">
                            <div className="relative">
                                <img
                                    src="/svgdcode.svg"
                                    alt="Dogma Code Logo"
                                    className={`w-auto object-contain transition-all duration-300 group-hover:scale-110 ${scrolled ? 'h-10' : 'h-12'
                                        }`}
                                />
                            </div>
                            <div className="flex flex-col">
                                <h1 className={`font-bold leading-tight transition-all duration-300 ${scrolled ? 'text-xl' : 'text-2xl'
                                    }`}>
                                    <span className="text-[#2f3240] group-hover:text-[#25a86b] transition-colors duration-300">Dogma</span>
                                    <span className="text-[#25a86b] group-hover:text-[#1a8a54] transition-colors duration-300">Code</span>
                                </h1>
                                <span className={`text-gray-500 leading-none hidden sm:block font-medium transition-all duration-300 ${scrolled ? 'text-xs' : 'text-sm'
                                    } group-hover:text-[#25a86b]`}>
                                    Web Solutions
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Ultra Modern Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-2">
                        {location.pathname === '/' ? (
                            <>
                                <a href="#inicio" className="relative px-5 py-2.5 text-[#25a86b] bg-gradient-to-br from-[#25a86b]/15 to-[#25a86b]/10 rounded-2xl border border-[#25a86b]/20 font-semibold shadow-sm shadow-[#25a86b]/10 group overflow-hidden">
                                    <span className="relative z-10">Inicio</span>
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b]/20 to-[#1a8a54]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                                </a>
                                <Link
                                    to="/nosotros"
                                    onClick={handleScrollToTop}
                                    className="relative px-5 py-2.5 text-[#2f3240] hover:text-white rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 hover:shadow-lg hover:shadow-[#25a86b]/25"
                                >
                                    <span className="relative z-10">Nosotros</span>
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                </Link>
                                <Link
                                    to="/portafolio"
                                    onClick={handleScrollToTop}
                                    className="relative px-5 py-2.5 text-[#2f3240] hover:text-white rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 hover:shadow-lg hover:shadow-[#25a86b]/25"
                                >
                                    <span className="relative z-10">Portafolio</span>
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                </Link>
                                <Link
                                    to="/planes"
                                    onClick={handleScrollToTop}
                                    className="relative px-5 py-2.5 text-[#2f3240] hover:text-white rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 hover:shadow-lg hover:shadow-[#25a86b]/25"
                                >
                                    <span className="relative z-10">Planes</span>
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                </Link>
                                <Link
                                    to="/emprendedores"
                                    onClick={handleScrollToTop}
                                    className="relative px-5 py-2.5 text-[#2f3240] hover:text-white rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 hover:shadow-lg hover:shadow-[#25a86b]/25"
                                >
                                    <span className="relative z-10">Emprendedores</span>
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                </Link>
                                <div className="w-px h-8 bg-gradient-to-b from-transparent via-gray-300 to-transparent mx-2"></div>
                                <Link
                                    to="/contacto"
                                    onClick={handleScrollToTop}
                                    className="relative px-8 py-3 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] text-white rounded-2xl font-bold shadow-xl shadow-[#25a86b]/30 hover:shadow-2xl hover:shadow-[#25a86b]/40 transform hover:scale-110 hover:-translate-y-1 transition-all duration-500 group overflow-hidden border border-white/20"
                                >
                                    <span className="relative z-10 flex items-center space-x-2">
                                        <span>Contacto</span>
                                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/"
                                    onClick={handleScrollToTop}
                                    className={`relative px-5 py-2.5 rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 ${location.pathname === '/'
                                        ? 'text-[#25a86b] bg-gradient-to-br from-[#25a86b]/15 to-[#25a86b]/10 border border-[#25a86b]/20 shadow-sm shadow-[#25a86b]/10'
                                        : 'text-[#2f3240] hover:text-white hover:shadow-lg hover:shadow-[#25a86b]/25'
                                        }`}
                                >
                                    <span className="relative z-10">Inicio</span>
                                    {location.pathname !== '/' && (
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                    )}
                                </Link>
                                <Link
                                    to="/nosotros"
                                    onClick={handleScrollToTop}
                                    className={`relative px-5 py-2.5 rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 ${location.pathname === '/nosotros'
                                        ? 'text-[#25a86b] bg-gradient-to-br from-[#25a86b]/15 to-[#25a86b]/10 border border-[#25a86b]/20 shadow-sm shadow-[#25a86b]/10'
                                        : 'text-[#2f3240] hover:text-white hover:shadow-lg hover:shadow-[#25a86b]/25'
                                        }`}
                                >
                                    <span className="relative z-10">Nosotros</span>
                                    {location.pathname !== '/nosotros' && (
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                    )}
                                </Link>
                                <Link
                                    to="/portafolio"
                                    onClick={handleScrollToTop}
                                    className={`relative px-5 py-2.5 rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 ${location.pathname === '/portafolio'
                                        ? 'text-[#25a86b] bg-gradient-to-br from-[#25a86b]/15 to-[#25a86b]/10 border border-[#25a86b]/20 shadow-sm shadow-[#25a86b]/10'
                                        : 'text-[#2f3240] hover:text-white hover:shadow-lg hover:shadow-[#25a86b]/25'
                                        }`}
                                >
                                    <span className="relative z-10">Portafolio</span>
                                    {location.pathname !== '/portafolio' && (
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                    )}
                                </Link>
                                <Link
                                    to="/planes"
                                    onClick={handleScrollToTop}
                                    className={`relative px-5 py-2.5 rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 ${location.pathname === '/planes'
                                        ? 'text-[#25a86b] bg-gradient-to-br from-[#25a86b]/15 to-[#25a86b]/10 border border-[#25a86b]/20 shadow-sm shadow-[#25a86b]/10'
                                        : 'text-[#2f3240] hover:text-white hover:shadow-lg hover:shadow-[#25a86b]/25'
                                        }`}
                                >
                                    <span className="relative z-10">Planes</span>
                                    {location.pathname !== '/planes' && (
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                    )}
                                </Link>
                                <Link
                                    to="/emprendedores"
                                    onClick={handleScrollToTop}
                                    className={`relative px-5 py-2.5 rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 ${location.pathname === '/emprendedores'
                                        ? 'text-[#25a86b] bg-gradient-to-br from-[#25a86b]/15 to-[#25a86b]/10 border border-[#25a86b]/20 shadow-sm shadow-[#25a86b]/10'
                                        : 'text-[#2f3240] hover:text-white hover:shadow-lg hover:shadow-[#25a86b]/25'
                                        }`}
                                >
                                    <span className="relative z-10">Emprendedores</span>
                                    {location.pathname !== '/emprendedores' && (
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                    )}
                                </Link>
                                <div className="w-px h-8 bg-gradient-to-b from-transparent via-gray-300 to-transparent mx-2"></div>
                                <Link
                                    to="/contacto"
                                    onClick={handleScrollToTop}
                                    className={`relative px-8 py-3 rounded-2xl font-bold shadow-xl transform hover:scale-110 hover:-translate-y-1 transition-all duration-500 group overflow-hidden border border-white/20 ${location.pathname === '/contacto'
                                        ? 'bg-gradient-to-br from-[#1a8a54] to-[#25a86b] text-white shadow-[#25a86b]/40 hover:shadow-2xl hover:shadow-[#25a86b]/50'
                                        : 'bg-gradient-to-br from-[#25a86b] to-[#1a8a54] text-white shadow-[#25a86b]/30 hover:shadow-2xl hover:shadow-[#25a86b]/40'
                                        }`}
                                >
                                    <span className="relative z-10 flex items-center space-x-2">
                                        <span>Contacto</span>
                                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Ultra Modern Mobile Menu Button */}
                    <div className="lg:hidden flex items-center">
                        <button
                            onClick={toggleMenu}
                            className="relative p-3 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200/50 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-[#25a86b]/20 hover:border-[#25a86b]/30 focus:outline-none focus:ring-4 focus:ring-[#25a86b]/20 transition-all duration-300 group hover:scale-110"
                            aria-label="Toggle menu"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b]/10 to-[#1a8a54]/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <svg
                                className={`h-6 w-6 relative z-10 transition-all duration-500 ${isMenuOpen
                                    ? 'text-[#25a86b] rotate-180 scale-110'
                                    : 'text-[#2f3240] group-hover:text-[#25a86b] group-hover:scale-110'
                                    }`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2.5}
                            >
                                {isMenuOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Ultra Modern Mobile Menu */}
                <div className={`lg:hidden transition-all duration-500 ease-out ${isMenuOpen
                    ? 'max-h-screen opacity-100 pb-8'
                    : 'max-h-0 opacity-0 overflow-hidden'
                    }`}>
                    <div className="pt-6 px-2 space-y-3 bg-gradient-to-b from-white/80 via-white/60 to-transparent backdrop-blur-sm rounded-b-3xl border-b border-gray-200/30">
                        {location.pathname === '/' ? (
                            <>
                                <a
                                    href="#inicio"
                                    onClick={closeMenu}
                                    className="block px-6 py-4 text-[#25a86b] bg-gradient-to-br from-[#25a86b]/15 to-[#25a86b]/10 rounded-2xl border border-[#25a86b]/20 shadow-sm shadow-[#25a86b]/10 font-semibold transform hover:scale-105 transition-all duration-300"
                                >
                                    <div className="flex items-center justify-between">
                                        <span>Inicio</span>
                                        <div className="w-2 h-2 bg-[#25a86b] rounded-full animate-pulse"></div>
                                    </div>
                                </a>
                                <Link
                                    to="/nosotros"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className="block px-6 py-4 text-[#2f3240] hover:text-white rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 hover:shadow-lg hover:shadow-[#25a86b]/25 relative"
                                >
                                    <span className="relative z-10 flex items-center justify-between">
                                        <span>Nosotros</span>
                                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                </Link>
                                <Link
                                    to="/portafolio"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className="block px-6 py-4 text-[#2f3240] hover:text-white rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 hover:shadow-lg hover:shadow-[#25a86b]/25 relative"
                                >
                                    <span className="relative z-10 flex items-center justify-between">
                                        <span>Portafolio</span>
                                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                </Link>
                                <a
                                    href="#servicios"
                                    onClick={closeMenu}
                                    className="block px-6 py-4 text-[#2f3240] hover:text-white rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 hover:shadow-lg hover:shadow-[#25a86b]/25 relative"
                                >
                                    <span className="relative z-10 flex items-center justify-between">
                                        <span>Servicios</span>
                                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                </a>
                                <a
                                    href="#nuestro-proceso"
                                    onClick={closeMenu}
                                    className="block px-6 py-4 text-[#2f3240] hover:text-white rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 hover:shadow-lg hover:shadow-[#25a86b]/25 relative"
                                >
                                    <span className="relative z-10 flex items-center justify-between">
                                        <span>Proceso</span>
                                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                </a>
                                <Link
                                    to="/planes"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className="block px-6 py-4 text-[#2f3240] hover:text-white rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 hover:shadow-lg hover:shadow-[#25a86b]/25 relative"
                                >
                                    <span className="relative z-10 flex items-center justify-between">
                                        <span>Planes</span>
                                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                </Link>
                                <Link
                                    to="/emprendedores"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className="block px-6 py-4 text-[#2f3240] hover:text-white rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 hover:shadow-lg hover:shadow-[#25a86b]/25 relative"
                                >
                                    <span className="relative z-10 flex items-center justify-between">
                                        <span>Emprendedores</span>
                                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                </Link>
                                <div className="px-2 pt-4">
                                    <Link
                                        to="/contacto"
                                        onClick={() => { closeMenu(); handleScrollToTop(); }}
                                        className="block px-8 py-4 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] text-white text-center rounded-2xl font-bold shadow-xl shadow-[#25a86b]/30 hover:shadow-2xl hover:shadow-[#25a86b]/40 transform hover:scale-105 hover:-translate-y-1 transition-all duration-500 group overflow-hidden border border-white/20"
                                    >
                                        <span className="relative z-10 flex items-center justify-center space-x-2">
                                            <span>Contacto</span>
                                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </span>
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                                    </Link>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className={`block px-6 py-4 rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 ${location.pathname === '/'
                                        ? 'text-[#25a86b] bg-gradient-to-br from-[#25a86b]/15 to-[#25a86b]/10 border border-[#25a86b]/20 shadow-sm shadow-[#25a86b]/10'
                                        : 'text-[#2f3240] hover:text-white hover:shadow-lg hover:shadow-[#25a86b]/25 relative'
                                        }`}
                                >
                                    <span className="relative z-10 flex items-center justify-between">
                                        <span>Inicio</span>
                                        {location.pathname === '/' ? (
                                            <div className="w-2 h-2 bg-[#25a86b] rounded-full animate-pulse"></div>
                                        ) : (
                                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        )}
                                    </span>
                                    {location.pathname !== '/' && (
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                    )}
                                </Link>
                                <Link
                                    to="/nosotros"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className={`block px-6 py-4 rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 ${location.pathname === '/nosotros'
                                        ? 'text-[#25a86b] bg-gradient-to-br from-[#25a86b]/15 to-[#25a86b]/10 border border-[#25a86b]/20 shadow-sm shadow-[#25a86b]/10'
                                        : 'text-[#2f3240] hover:text-white hover:shadow-lg hover:shadow-[#25a86b]/25 relative'
                                        }`}
                                >
                                    <span className="relative z-10 flex items-center justify-between">
                                        <span>Nosotros</span>
                                        {location.pathname === '/nosotros' ? (
                                            <div className="w-2 h-2 bg-[#25a86b] rounded-full animate-pulse"></div>
                                        ) : (
                                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        )}
                                    </span>
                                    {location.pathname !== '/nosotros' && (
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                    )}
                                </Link>
                                <Link
                                    to="/portafolio"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className={`block px-6 py-4 rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 ${location.pathname === '/portafolio'
                                        ? 'text-[#25a86b] bg-gradient-to-br from-[#25a86b]/15 to-[#25a86b]/10 border border-[#25a86b]/20 shadow-sm shadow-[#25a86b]/10'
                                        : 'text-[#2f3240] hover:text-white hover:shadow-lg hover:shadow-[#25a86b]/25 relative'
                                        }`}
                                >
                                    <span className="relative z-10 flex items-center justify-between">
                                        <span>Portafolio</span>
                                        {location.pathname === '/portafolio' ? (
                                            <div className="w-2 h-2 bg-[#25a86b] rounded-full animate-pulse"></div>
                                        ) : (
                                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        )}
                                    </span>
                                    {location.pathname !== '/portafolio' && (
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                    )}
                                </Link>
                                <Link
                                    to="/#servicios"
                                    onClick={closeMenu}
                                    className="block px-6 py-4 text-[#2f3240] hover:text-white rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 hover:shadow-lg hover:shadow-[#25a86b]/25 relative"
                                >
                                    <span className="relative z-10 flex items-center justify-between">
                                        <span>Servicios</span>
                                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                </Link>
                                <Link
                                    to="/#nuestro-proceso"
                                    onClick={closeMenu}
                                    className="block px-6 py-4 text-[#2f3240] hover:text-white rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 hover:shadow-lg hover:shadow-[#25a86b]/25 relative"
                                >
                                    <span className="relative z-10 flex items-center justify-between">
                                        <span>Proceso</span>
                                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                </Link>
                                <Link
                                    to="/planes"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className={`block px-6 py-4 rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 ${location.pathname === '/planes'
                                        ? 'text-[#25a86b] bg-gradient-to-br from-[#25a86b]/15 to-[#25a86b]/10 border border-[#25a86b]/20 shadow-sm shadow-[#25a86b]/10'
                                        : 'text-[#2f3240] hover:text-white hover:shadow-lg hover:shadow-[#25a86b]/25 relative'
                                        }`}
                                >
                                    <span className="relative z-10 flex items-center justify-between">
                                        <span>Planes</span>
                                        {location.pathname === '/planes' ? (
                                            <div className="w-2 h-2 bg-[#25a86b] rounded-full animate-pulse"></div>
                                        ) : (
                                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        )}
                                    </span>
                                    {location.pathname !== '/planes' && (
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                    )}
                                </Link>
                                <Link
                                    to="/emprendedores"
                                    onClick={() => { closeMenu(); handleScrollToTop(); }}
                                    className={`block px-6 py-4 rounded-2xl font-semibold transition-all duration-300 group overflow-hidden hover:scale-105 ${location.pathname === '/emprendedores'
                                        ? 'text-[#25a86b] bg-gradient-to-br from-[#25a86b]/15 to-[#25a86b]/10 border border-[#25a86b]/20 shadow-sm shadow-[#25a86b]/10'
                                        : 'text-[#2f3240] hover:text-white hover:shadow-lg hover:shadow-[#25a86b]/25 relative'
                                        }`}
                                >
                                    <span className="relative z-10 flex items-center justify-between">
                                        <span>Emprendedores</span>
                                        {location.pathname === '/emprendedores' ? (
                                            <div className="w-2 h-2 bg-[#25a86b] rounded-full animate-pulse"></div>
                                        ) : (
                                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        )}
                                    </span>
                                    {location.pathname !== '/emprendedores' && (
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                                    )}
                                </Link>
                                <div className="px-2 pt-4">
                                    <Link
                                        to="/contacto"
                                        onClick={() => { closeMenu(); handleScrollToTop(); }}
                                        className={`block px-8 py-4 text-white text-center rounded-2xl font-bold shadow-xl transform hover:scale-105 hover:-translate-y-1 transition-all duration-500 group overflow-hidden border border-white/20 ${location.pathname === '/contacto'
                                            ? 'bg-gradient-to-br from-[#1a8a54] to-[#25a86b] shadow-[#25a86b]/40 hover:shadow-2xl hover:shadow-[#25a86b]/50'
                                            : 'bg-gradient-to-br from-[#25a86b] to-[#1a8a54] shadow-[#25a86b]/30 hover:shadow-2xl hover:shadow-[#25a86b]/40'
                                            }`}
                                    >
                                        <span className="relative z-10 flex items-center justify-center space-x-2">
                                            <span>Contacto</span>
                                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </span>
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                                    </Link>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
