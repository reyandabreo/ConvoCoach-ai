import React, { useState, useContext, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatBubblesIcon } from './icons';
import { NavigationContext } from '../App';
import { AppState } from '../types';

interface NavbarProps {}

export const Navbar: React.FC<NavbarProps> = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { navigate } = useContext(NavigationContext);
    
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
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
            <motion.nav 
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={`fixed w-full z-20 top-0 start-0 transition-all duration-300 ${
                    scrolled 
                        ? 'bg-gray-900/95 backdrop-blur-md border-b border-gray-800 shadow-lg shadow-brand-primary/5' 
                        : 'bg-gray-900/80 backdrop-blur-md border-b border-gray-800'
                }`}
            >
                <div className="max-w-screen-xl flex items-center justify-between mx-auto p-4">
                    {/* Brand */}
                    <motion.button 
                        onClick={() => handleNavClick(AppState.LANDING_PAGE)} 
                        className="flex items-center space-x-3 group"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <motion.div
                            animate={{ rotate: [0, 5, -5, 0] }}
                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                        >
                            <ChatBubblesIcon className="h-8 w-8 text-brand-secondary group-hover:text-brand-primary transition-colors" />
                        </motion.div>
                        <span className="self-center text-2xl font-bold whitespace-nowrap bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">ConvoCoach</span>
                    </motion.button>
                    
                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center">
                        <ul className="flex items-center space-x-8">
                            {navLinks.map((link, index) => (
                                <motion.li 
                                    key={link.name}
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <motion.button 
                                        onClick={() => handleNavClick(link.state, link.section)} 
                                        className="relative text-sm font-medium text-gray-300 hover:text-white transition-colors group"
                                        whileHover={{ y: -2 }}
                                    >
                                        {link.name}
                                        <motion.span 
                                            className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-brand-secondary to-brand-primary"
                                            initial={{ width: 0 }}
                                            whileHover={{ width: '100%' }}
                                            transition={{ duration: 0.3 }}
                                        />
                                    </motion.button>
                                </motion.li>
                            ))}
                        </ul>
                    </div>

                    {/* Right side buttons & Hamburger */}
                    <div className="flex items-center space-x-2">
                        <motion.button 
                            onClick={() => handleNavClick(AppState.SELECTING_MODE)} 
                            className="hidden md:inline-block relative rounded-lg bg-gradient-to-r from-brand-cta to-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg hover:shadow-xl hover:shadow-brand-cta/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 transition-all overflow-hidden group"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span className="relative z-10">Get Started</span>
                            <motion.div 
                                className="absolute inset-0 bg-gradient-to-r from-orange-600 to-brand-cta"
                                initial={{ x: '100%' }}
                                whileHover={{ x: 0 }}
                                transition={{ duration: 0.3 }}
                            />
                        </motion.button>
                        <motion.button 
                            onClick={() => setIsOpen(!isOpen)} 
                            type="button" 
                            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded-lg md:hidden hover:bg-gray-700/50 focus:outline-none focus:ring-2 focus:ring-brand-secondary transition-all" 
                            aria-controls="navbar-mobile-menu" 
                            aria-expanded={isOpen}
                            whileTap={{ scale: 0.9 }}
                        >
                            <span className="sr-only">Open main menu</span>
                            <motion.svg 
                                className="w-5 h-5" 
                                aria-hidden="true" 
                                xmlns="http://www.w3.org/2000/svg" 
                                fill="none" 
                                viewBox="0 0 17 14"
                                animate={isOpen ? { rotate: 90 } : { rotate: 0 }}
                            >
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/>
                            </motion.svg>
                        </motion.button>
                    </div>
                </div>
            </motion.nav>
            
            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        id="navbar-mobile-menu" 
                        className="md:hidden fixed top-0 left-0 w-full h-full bg-gray-900/98 backdrop-blur-lg z-50"
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    >
                        <div className="flex justify-between items-center p-4 border-b border-gray-800 h-[73px]">
                            <button onClick={() => handleNavClick(AppState.LANDING_PAGE)} className="flex items-center space-x-3">
                                <ChatBubblesIcon className="h-8 w-8 text-brand-secondary" />
                                <span className="self-center text-2xl font-bold whitespace-nowrap bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">ConvoCoach</span>
                            </button>
                            <motion.button 
                                onClick={() => setIsOpen(false)} 
                                type="button" 
                                className="p-2 text-gray-400 rounded-lg hover:bg-gray-700/50"
                                whileHover={{ rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <span className="sr-only">Close menu</span>
                                <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </motion.button>
                        </div>
                        <ul className="flex flex-col p-8 space-y-6">
                            {navLinks.map((link, index) => (
                                <motion.li 
                                    key={link.name}
                                    initial={{ opacity: 0, x: -50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <motion.button 
                                        onClick={() => handleNavClick(link.state, link.section)} 
                                        className="text-xl text-gray-300 hover:text-brand-secondary transition-colors w-full text-left group flex items-center"
                                        whileHover={{ x: 10 }}
                                    >
                                        <span className="w-0 group-hover:w-8 h-0.5 bg-brand-secondary transition-all duration-300 mr-3"></span>
                                        {link.name}
                                    </motion.button>
                                </motion.li>
                            ))}
                        </ul>
                        <motion.div 
                            className="absolute bottom-8 left-8 right-8"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <motion.button 
                                onClick={() => handleNavClick(AppState.SELECTING_MODE)} 
                                className="w-full rounded-lg bg-gradient-to-r from-brand-cta to-orange-600 px-5 py-3 text-base font-semibold text-white shadow-lg hover:shadow-xl hover:shadow-brand-cta/50 transition-all"
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Get Started
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};
