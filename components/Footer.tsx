import React, { useContext } from 'react';
import { ChatBubblesIcon, LinkedInIcon, TwitterXIcon, FacebookIcon, InstagramIcon } from './icons';
import { NavigationContext } from '../App';
import { AppState } from '../types';

export const Footer = () => {
    const { navigate } = useContext(NavigationContext);

    const footerLinks = {
        product: [
            { name: "Features", state: AppState.LANDING_PAGE, section: "features" },
            { name: "How It Works", state: AppState.LANDING_PAGE, section: "how-it-works" },
            { name: "Pricing", state: AppState.PRICING },
            { name: "Download", state: AppState.DOWNLOAD },
        ],
        company: [
            { name: "About Us", state: AppState.ABOUT },
            { name: "Careers", state: AppState.CAREERS },
            { name: "Blog", state: AppState.BLOG },
            { name: "Contact Us", state: AppState.CONTACT },
        ],
        resources: [
            { name: "Help Center", state: AppState.HELP },
            { name: "FAQ", state: AppState.FAQ },
            { name: "Privacy Policy", state: AppState.LEGAL },
            { name: "Terms of Service", state: AppState.LEGAL },
        ],
        social: [
            { name: "LinkedIn", href: "#", icon: LinkedInIcon },
            { name: "Twitter", href: "#", icon: TwitterXIcon },
            { name: "Facebook", href: "#", icon: FacebookIcon },
            { name: "Instagram", href: "#", icon: InstagramIcon },
        ],
    };

    return (
        <footer className="bg-gray-900 border-t border-gray-800" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">Footer</h2>
            <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8">
                         <button onClick={() => navigate(AppState.LANDING_PAGE)} className="flex items-center space-x-3">
                             <ChatBubblesIcon className="h-8 w-8 text-brand-secondary" />
                            <span className="text-2xl font-semibold text-white">ConvoCoach</span>
                        </button>
                        <p className="text-sm leading-6 text-gray-300">
                            Helping you speak and connect with confidence.
                        </p>
                    </div>
                    <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-white">PRODUCT</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    {footerLinks.product.map((item) => (
                                        <li key={item.name}>
                                            <button onClick={() => navigate(item.state, { section: item.section })} className="text-sm leading-6 text-gray-300 hover:text-white">
                                                {item.name}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-white">COMPANY</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    {footerLinks.company.map((item) => (
                                        <li key={item.name}>
                                            <button onClick={() => navigate(item.state)} className="text-sm leading-6 text-gray-300 hover:text-white">
                                                {item.name}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-white">RESOURCES</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    {footerLinks.resources.map((item) => (
                                        <li key={item.name}>
                                            <button onClick={() => navigate(item.state)} className="text-sm leading-6 text-gray-300 hover:text-white">
                                                {item.name}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-gray-800 pt-8 sm:mt-20 lg:mt-24 sm:flex sm:items-center sm:justify-between">
                    <div className="flex space-x-6 sm:order-2">
                        {footerLinks.social.map((item) => (
                            <a key={item.name} href={item.href} className="text-gray-500 hover:text-gray-400">
                                <span className="sr-only">{item.name}</span>
                                <item.icon className="h-6 w-6" aria-hidden="true" />
                            </a>
                        ))}
                    </div>
                    <p className="mt-8 text-xs leading-5 text-gray-400 sm:order-1 sm:mt-0">
                        &copy; 2025 ConvoCoach. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};