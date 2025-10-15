import React, { useState } from 'react';

const GestformaLogo: React.FC = () => (
    <div className="flex items-center space-x-3">
        <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.25278C12 6.25278 5.66304 3 3.75 3C1.83696 3 1.5 4.5 1.5 6.25278C1.5 8.00556 1.5 15.9944 1.5 17.7472C1.5 19.5 1.83696 21 3.75 21C5.66304 21 12 17.7472 12 17.7472" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.25278C12 6.25278 18.337 3 20.25 3C22.163 3 22.5 4.5 22.5 6.25278C22.5 8.00556 22.5 15.9944 22.5 17.7472C22.5 19.5 22.163 21 20.25 21C18.337 21 12 17.7472 12 17.7472" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.25278V17.7472" />
        </svg>
        <span className="text-2xl font-bold text-gray-800 tracking-wide">
            GESTFORMA <span className="font-light">ACADEMY.</span>
        </span>
    </div>
);

const NavLinks: React.FC<{ className?: string; onLinkClick?: () => void }> = ({ className, onLinkClick }) => {
    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const targetId = e.currentTarget.getAttribute('href')?.substring(1);
        if (targetId) {
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                if(onLinkClick) onLinkClick();
            }
        }
    };
    
    return (
        <nav className={className}>
            <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); if (onLinkClick) onLinkClick(); }} className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">Início</a>
            <a href="#cursos" onClick={handleNavClick} className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">Cursos</a>
            <a href="#testemunhos" onClick={handleNavClick} className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">Testemunhos</a>
            <a href="#sobre-nos" onClick={handleNavClick} className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">Sobre Nós</a>
            <a href="#contacto" onClick={handleNavClick} className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">Contacto</a>
        </nav>
    );
};

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
        setIsMenuOpen(false);
    }

    return (
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <GestformaLogo />
                    <div className="hidden md:flex items-center space-x-8">
                        <NavLinks className="flex items-baseline space-x-4" />
                        <a href="#contacto" onClick={handleScrollToContact} className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-transform hover:scale-105">
                            Inscreva-se
                        </a>
                    </div>
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-800 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500" aria-expanded={isMenuOpen}>
                            <span className="sr-only">Open main menu</span>
                            {isMenuOpen ? (
                                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                         <NavLinks className="flex flex-col space-y-2" onLinkClick={() => setIsMenuOpen(false)} />
                         <a href="#contacto" onClick={handleScrollToContact} className="block w-full text-center mt-2 bg-blue-600 text-white px-4 py-2 rounded-md text-base font-medium hover:bg-blue-700">
                            Inscreva-se
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;