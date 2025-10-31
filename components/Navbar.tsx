import React, { useState, useContext, useEffect } from 'react';
import { ChatBubblesIcon } from './icons';
import { NavigationContext } from '../App';
import { AppState } from '../types';

interface NavbarProps {}

export const Navbar: React.FC<NavbarProps> = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { navigate } = useContext(NavigationContext);
    
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    const navLinks = [
        { name: 'Features', state: AppState.LANDING_PAGE, section: 'features' },
        { name: 'How It Works', state: AppState.LANDING_PAGE, section: 'how-it-works' },
        { name: 'Testimonials', state: AppState.LANDING_PAGE, section: 'testimonials' },
    ];

    const handleNavClick = (state: AppState, section?: string) => {
        navigate(state, { section });
        setIsOpen(false);
    };

    return (
        <header>
            <nav className="bg-gray-900/80 backdrop-blur-md fixed w-full z-20 top-0 start-0 border-b border-gray-800">
                <div className="max-w-screen-xl flex items-center justify-between mx-auto p-4">
                    {/* Brand */}
                    <button onClick={() => handleNavClick(AppState.LANDING_PAGE)} className="flex items-center space-x-3">
                        <ChatBubblesIcon className="h-8 w-8 text-brand-secondary" />
                        <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">ConvoCoach</span>
                    </button>
                    
                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center">
                        <ul className="flex items-center space-x-8">
                            {navLinks.map(link => (
                                <li key={link.name}>
                                    <button onClick={() => handleNavClick(link.state, link.section)} className="text-sm font-medium text-gray-300 hover:text-brand-secondary transition-colors">{link.name}</button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right side buttons & Hamburger */}
                    <div className="flex items-center space-x-2">
                        <button onClick={() => handleNavClick(AppState.SELECTING_MODE)} className="hidden md:inline-block rounded-md bg-brand-cta px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 transition-colors">
                            Get Started
                        </button>
                        <button onClick={() => setIsOpen(!isOpen)} type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded-lg md:hidden hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600" aria-controls="navbar-mobile-menu" aria-expanded={isOpen}>
                            <span className="sr-only">Open main menu</span>
                            <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </nav>
            
            {/* Mobile Menu Overlay */}
            <div id="navbar-mobile-menu" className={`md:hidden fixed top-0 left-0 w-full h-full bg-gray-900 z-50 transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                 <div className="flex justify-between items-center p-4 border-b border-gray-800 h-[73px]">
                     <button onClick={() => handleNavClick(AppState.LANDING_PAGE)} className="flex items-center space-x-3">
                        <ChatBubblesIcon className="h-8 w-8 text-brand-secondary" />
                        <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">ConvoCoach</span>
                    </button>
                    <button onClick={() => setIsOpen(false)} type="button" className="p-2 text-gray-400 rounded-lg hover:bg-gray-700">
                        <span className="sr-only">Close menu</span>
                        <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <ul className="flex flex-col p-8 space-y-6">
                    {navLinks.map(link => (
                        <li key={link.name}>
                            <button onClick={() => handleNavClick(link.state, link.section)} className="text-xl text-gray-300 hover:text-brand-secondary transition-colors w-full text-left">{link.name}</button>
                        </li>
                    ))}
                </ul>
                 <div className="absolute bottom-8 left-8 right-8">
                     <button onClick={() => handleNavClick(AppState.SELECTING_MODE)} className="w-full rounded-md bg-brand-cta px-5 py-3 text-base font-semibold text-white shadow-sm hover:bg-orange-600 transition-colors">
                        Get Started
                    </button>
                </div>
            </div>
        </header>
    );
};
