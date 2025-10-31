import React, { useState, useContext } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { NavigationContext } from '../App';
import { AppState } from '../types';


const AccordionItem: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-gray-700">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex justify-between items-center w-full py-5 text-left text-lg font-medium text-white"
            >
                <span>{title}</span>
                <svg
                    className={`w-6 h-6 transform transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            {isOpen && (
                <div className="pb-5 pr-4 pl-2 text-gray-400">
                    {children}
                </div>
            )}
        </div>
    );
};


const PageWrapper: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="flex flex-col min-h-screen bg-gray-900 text-gray-100">
        <Navbar />
        <main className="flex-grow">
            <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-12 text-center">{title}</h1>
                <div className="prose prose-invert prose-lg mx-auto text-gray-300 max-w-none">
                    {children}
                </div>
            </div>
        </main>
        <Footer />
    </div>
);

export const AboutPage = () => (
    <PageWrapper title="About Us">
        <h2>Our Mission</h2>
        <p>At ConvoCoach, our mission is to empower individuals across the globe to communicate with confidence. We believe that effective communication is a cornerstone of personal and professional success. Whether you're a student preparing for an interview, a professional pitching a groundbreaking idea, or someone looking to improve their daily interactions, our AI-powered platform provides a safe, supportive, and effective space to practice and grow.</p>
        <h2>Our Story</h2>
        <p>Founded by a team of linguists, software engineers, and communication experts, ConvoCoach was born from a shared passion for leveraging technology to solve real-world challenges. We saw a need for a personalized, on-demand tool that could provide the kind of nuanced feedback typically only available through expensive one-on-one coaching. By harnessing the power of advanced AI, we've created 'Leo,' your personal conversation partner, available anytime, anywhere.</p>
    </PageWrapper>
);

export const PricingPage = () => {
    const { navigate } = useContext(NavigationContext);
    return (
        <PageWrapper title="Simple, Transparent Pricing">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 not-prose">
                <div className="border border-gray-700 rounded-2xl p-8 flex flex-col transition-transform transform hover:scale-105 hover:border-brand-primary">
                    <h3 className="text-2xl font-bold text-white">Starter</h3>
                    <p className="mt-4 text-gray-400">For casual learners and beginners.</p>
                    <div className="mt-8">
                        <span className="text-5xl font-extrabold text-white">$10</span>
                        <span className="text-xl font-medium text-gray-400">/mo</span>
                    </div>
                    <ul className="mt-8 space-y-4 text-gray-300">
                        <li className="flex items-center"><span className="text-brand-secondary mr-2">✓</span> 10 sessions per month</li>
                        <li className="flex items-center"><span className="text-brand-secondary mr-2">✓</span> Standard feedback reports</li>
                        <li className="flex items-center"><span className="text-brand-secondary mr-2">✓</span> Access to all scenarios</li>
                    </ul>
                    <button onClick={() => navigate(AppState.SELECTING_MODE)} className="mt-auto block w-full bg-brand-primary text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center">Get Started</button>
                </div>
                <div className="border border-brand-secondary rounded-2xl p-8 flex flex-col ring-2 ring-brand-secondary transition-transform transform hover:scale-105">
                     <h3 className="text-2xl font-bold text-white">Pro</h3>
                    <p className="mt-4 text-brand-secondary">Most Popular</p>
                    <div className="mt-8">
                        <span className="text-5xl font-extrabold text-white">$25</span>
                        <span className="text-xl font-medium text-gray-400">/mo</span>
                    </div>
                    <ul className="mt-8 space-y-4 text-gray-300">
                        <li className="flex items-center"><span className="text-brand-secondary mr-2">✓</span> Unlimited sessions</li>
                        <li className="flex items-center"><span className="text-brand-secondary mr-2">✓</span> Advanced feedback reports</li>
                        <li className="flex items-center"><span className="text-brand-secondary mr-2">✓</span> Access to all scenarios</li>
                        <li className="flex items-center"><span className="text-brand-secondary mr-2">✓</span> Priority support</li>
                    </ul>
                    <button onClick={() => navigate(AppState.SELECTING_MODE)} className="mt-auto block w-full bg-brand-secondary text-white py-3 rounded-lg font-semibold hover:bg-teal-500 transition-colors text-center">Choose Pro</button>
                </div>
            </div>
        </PageWrapper>
    );
};

export const BlogPage = () => (
    <PageWrapper title="ConvoCoach Blog">
        <p className="text-center mb-12">Welcome to our blog! Here you'll find tips, tricks, and insights on how to become a more effective and confident communicator.</p>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 not-prose">
            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold text-white">5 Ways to Eliminate Filler Words</h3>
                <p className="text-gray-400 mt-2">Discover practical techniques to pause effectively and speak with more precision. Coming soon!</p>
            </div>
             <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold text-white">How to Nail the "Tell Me About Yourself" Question</h3>
                <p className="text-gray-400 mt-2">A deep dive into crafting the perfect introduction for any job interview. Coming soon!</p>
            </div>
        </div>
    </PageWrapper>
);

export const ContactPage = () => (
    <PageWrapper title="Contact Us">
        <p className="text-center">Have questions, feedback, or need support? We'd love to hear from you. Fill out the form below or email us directly at <a href="mailto:support@convocoach.ai" className="text-brand-secondary hover:underline">support@convocoach.ai</a>.</p>
        <div className="mt-12 not-prose">
            <form action="#" method="POST" className="mx-auto max-w-xl">
                <div className="grid grid-cols-1 gap-y-6 gap-x-8 sm:grid-cols-2">
                    <div>
                        <label htmlFor="first-name" className="block text-sm font-semibold leading-6 text-white">First name</label>
                        <div className="mt-2.5">
                            <input type="text" name="first-name" id="first-name" autoComplete="given-name" className="block w-full rounded-md border-0 bg-white/5 py-2 px-3.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-brand-secondary sm:text-sm sm:leading-6" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="last-name" className="block text-sm font-semibold leading-6 text-white">Last name</label>
                        <div className="mt-2.5">
                            <input type="text" name="last-name" id="last-name" autoComplete="family-name" className="block w-full rounded-md border-0 bg-white/5 py-2 px-3.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-brand-secondary sm:text-sm sm:leading-6" />
                        </div>
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="email" className="block text-sm font-semibold leading-6 text-white">Email</label>
                        <div className="mt-2.5">
                             <input type="email" name="email" id="email" autoComplete="email" className="block w-full rounded-md border-0 bg-white/5 py-2 px-3.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-brand-secondary sm:text-sm sm:leading-6" />
                        </div>
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="message" className="block text-sm font-semibold leading-6 text-white">Message</label>
                        <div className="mt-2.5">
                            <textarea name="message" id="message" rows={4} className="block w-full rounded-md border-0 bg-white/5 py-2 px-3.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-brand-secondary sm:text-sm sm:leading-6"></textarea>
                        </div>
                    </div>
                </div>
                <div className="mt-10">
                    <button type="submit" disabled className="block w-full rounded-md bg-brand-cta px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 disabled:opacity-50 disabled:cursor-not-allowed">
                        Send message (UI only)
                    </button>
                </div>
            </form>
        </div>
    </PageWrapper>
);

export const LegalPage = () => (
    <PageWrapper title="Legal Information">
        <h2>Privacy Policy</h2>
        <p>Your privacy is important to us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use ConvoCoach. We are committed to protecting your personal data and your right to privacy.</p>
        <p><strong>Information We Collect:</strong> We may collect personal information such as your name and email address when you register. We also process audio data from your practice sessions to provide our services. This audio is used solely for analysis and is deleted from our servers after 24 hours.</p>
        
        <h2 className="mt-12">Terms of Service</h2>
        <p>By accessing or using ConvoCoach, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, then you do not have permission to access the service.</p>
        <p><strong>Use of Service:</strong> You agree to use our service for its intended purpose of practicing conversation skills. You will not use the service for any illegal or unauthorized purpose. You are responsible for all your activity in connection with the services.</p>
    </PageWrapper>
);

export const DownloadPage = () => (
    <PageWrapper title="Download ConvoCoach">
        <p>Our mobile application is coming soon to the Apple App Store and Google Play Store. Stay tuned for updates and get ready to practice on the go!</p>
    </PageWrapper>
);

export const CareersPage = () => (
    <PageWrapper title="Careers">
        <p>We're on a mission to help the world communicate with confidence, and we're looking for passionate, talented people to join our team. If you're excited by the intersection of AI, education, and human connection, we'd love to hear from you.</p>
        <p>There are no open positions at this time, but please check back later!</p>
    </PageWrapper>
);

export const HelpPage = () => (
    <PageWrapper title="Help Center">
         <div className="not-prose">
            <AccordionItem title="How do I start a session?">
                <p>To start, simply choose a conversation mode from the main screen after clicking 'Get Started'. Make sure your browser has granted microphone permissions. When you're ready, tap the central 'Orb' and start speaking!</p>
            </AccordionItem>
            <AccordionItem title="What do the real-time metrics mean?">
                <p>The 'Pace' meter shows your words per minute (WPM). 'Filler Words' counts how many times you use words like 'um' or 'like'. This helps you build awareness of your speech habits as you talk.</p>
            </AccordionItem>
            <AccordionItem title="How is my report generated?">
                <p>After your session, the conversation transcript is securely sent to an advanced AI model which analyzes it based on metrics like grammar, vocabulary, and flow. It then generates the detailed, personalized feedback you see in the report.</p>
            </AccordionItem>
        </div>
    </PageWrapper>
);

export const FaqPage = () => (
     <PageWrapper title="Frequently Asked Questions">
        <div className="not-prose">
            <AccordionItem title="How does the AI work?">
                <p>ConvoCoach is powered by Google's advanced Gemini language models. This allows for natural, human-like conversation and sophisticated analysis of your speech patterns.</p>
            </AccordionItem>
            <AccordionItem title="Is my data private?">
                <p>Yes. We take privacy very seriously. Your conversation audio is processed to generate feedback and is deleted from our servers within 24 hours. We do not use your conversations for any other purpose and we do not sell your data.</p>
            </AccordionItem>
             <AccordionItem title="What languages are supported?">
                <p>Currently, ConvoCoach is optimized for practicing English conversation skills. We are exploring support for other languages in the future.</p>
            </AccordionItem>
        </div>
    </PageWrapper>
);