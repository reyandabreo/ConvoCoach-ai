import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { ChatBubblesIcon, BriefcaseIcon, ChartIcon, WaveformIcon } from './icons';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { NavigationContext } from '../App';
import { AppState } from '../types';


const HeroSection = () => (
    <section className="bg-gray-900 pt-28 md:pt-32 relative overflow-hidden">
        {/* Animated background gradients */}
        <div className="absolute top-0 left-0 w-full h-full">
            <motion.div 
                className="absolute top-0 left-1/4 w-96 h-96 bg-brand-primary/20 rounded-full blur-3xl"
                animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div 
                className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-secondary/20 rounded-full blur-3xl"
                animate={{ 
                    scale: [1.2, 1, 1.2],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
        </div>
        <div className="relative py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-12">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-tight md:text-5xl lg:text-6xl">
                    <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                        Speak with Confidence.
                    </span>
                    <br />
                    <span className="bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-cta bg-clip-text text-transparent animate-gradient">
                        Master Conversation with Your AI Partner.
                    </span>
                </h1>
            </motion.div>
            <motion.p 
                className="mb-8 text-lg font-normal lg:text-xl sm:px-16 lg:px-48 text-gray-400"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                ConvoCoach is your personal speaking gym. Get instant, private feedback on your fluency, clarity, and vocabulary. No pressure, just improvement.
            </motion.p>
            <motion.div 
                className="mt-12 px-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
            >
                <div className="relative mx-auto border-gray-800 bg-gray-800 border-[8px] rounded-t-xl h-[172px] w-full max-w-[301px] md:h-[294px] md:max-w-[512px] shadow-2xl shadow-brand-primary/20">
                    <div className="rounded-xl overflow-hidden h-[156px] md:h-[278px] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-2 space-y-2">
                        <motion.div 
                            className="flex justify-start"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8 }}
                        >
                            <div className="p-2 rounded-lg bg-gradient-to-r from-gray-700 to-gray-600 text-sm w-3/4 shadow-lg">That's a very interesting point.</div>
                        </motion.div>
                        <motion.div 
                            className="flex justify-end"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.0 }}
                        >
                            <div className="p-2 rounded-lg bg-gradient-to-r from-brand-primary to-purple-600 text-white text-sm w-3/4 shadow-lg">Well, in my last project, I...</div>
                        </motion.div>
                        <motion.div 
                            className="flex justify-end"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.2 }}
                        >
                            <div className="p-2 rounded-lg bg-gradient-to-r from-brand-primary/50 to-purple-600/50 text-gray-300 text-sm w-1/2 shadow-md">I found that...</div>
                        </motion.div>
                    </div>
                </div>
                <div className="relative mx-auto bg-gray-700 rounded-b-xl rounded-t-sm h-[17px] w-full max-w-[351px] md:h-[21px] md:max-w-[597px] flex justify-center items-center">
                    <motion.div 
                        className="absolute -bottom-5 w-20 h-20 rounded-full bg-gray-800 border-4 border-gray-700 flex items-center justify-center shadow-xl"
                        animate={{ 
                            scale: [1, 1.1, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <div className="w-10 h-10 bg-gradient-to-r from-brand-secondary to-brand-primary rounded-full pulse-glow"></div>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    </section>
);


const FeaturesSection = () => {
    const features = [
        { icon: WaveformIcon, title: "Live Voice Analysis", text: "See your voice come to life. Our 'Conversation Orb' provides instant visual feedback, while a live dashboard helps you monitor your speaking pace and eliminate filler words on the fly." },
        { icon: ChatBubblesIcon, title: "Real-Time Transcription", text: "Stay focused on the conversation. Your words are transcribed in real-time, creating a clear dialogue history so you can review what was said and craft the perfect response." },
        { icon: BriefcaseIcon, title: "Real-World Scenarios", text: "Practice for what matters most. From high-stakes job interviews to casual networking, select a scenario and our AI coach will provide a realistic, goal-oriented conversation." },
        { icon: ChartIcon, title: "Actionable Feedback Reports", text: "Turn practice into progress. Receive a comprehensive report after every session, complete with grammar fixes, vocabulary enhancements, and personalized tips to boost your skills." },
    ]
    
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };
    
    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };
    
    return (
        <section id="features" className="bg-gray-900 pt-24 pb-16 sm:pt-28 sm:pb-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-secondary/5 to-transparent"></div>
            <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
                <motion.div 
                    className="mx-auto max-w-2xl lg:text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-base font-semibold leading-7 text-brand-secondary uppercase tracking-wider">Practice Smarter</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent sm:text-4xl">Everything you need to improve</p>
                </motion.div>
                <motion.div 
                    className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-5xl"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
                        {features.map((feature, index) => (
                            <motion.div 
                                key={feature.title} 
                                className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 transition-all duration-300 hover:border-brand-secondary hover:shadow-2xl hover:shadow-brand-secondary/20 overflow-hidden"
                                variants={itemVariants}
                                whileHover={{ y: -8, scale: 1.02 }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/0 to-brand-secondary/0 group-hover:from-brand-primary/5 group-hover:to-brand-secondary/5 transition-all duration-300"></div>
                                <div className="relative">
                                    <motion.div 
                                        className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-brand-primary to-purple-600 shadow-lg"
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.6 }}
                                    >
                                        <feature.icon className="h-7 w-7 text-white" aria-hidden="true" />
                                    </motion.div>
                                    <h3 className="mt-6 text-xl font-bold text-white group-hover:text-brand-secondary transition-colors">{feature.title}</h3>
                                    <p className="mt-4 text-base leading-7 text-gray-400 group-hover:text-gray-300 transition-colors">{feature.text}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const HowItWorksSection = () => {
    const steps = [
        {
            name: "1. Choose Your Mode",
            description: "Select from 'Interview Prep,' 'Pitching,' 'Small Talk,' or 'Free Chat' to set your goal for the session.",
            imageUrl: "https://images.pexels.com/photos/1181345/pexels-photo-1181345.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        },
        {
            name: "2. Start the Conversation",
            description: "Tap the 'Orb' and just start talking. 'Leo,' your AI coach, will listen, respond, and guide the conversation naturally.",
            imageUrl: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        },
        {
            name: "3. Review & Improve",
            description: "End the session to instantly receive your detailed report. See your strengths, weaknesses, and clear-cut ways to improve your skills.",
            imageUrl: "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        }
    ];
    return (
        <section id="how-it-works" className="py-16 sm:py-20 relative overflow-hidden">
            <div className="absolute inset-0">
                <div className="absolute w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl top-1/4 left-0 -translate-x-1/2"></div>
                <div className="absolute w-96 h-96 bg-brand-secondary/10 rounded-full blur-3xl bottom-1/4 right-0 translate-x-1/2"></div>
            </div>
            <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
                <motion.div 
                    className="mx-auto max-w-2xl lg:text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-base font-semibold leading-7 text-brand-secondary uppercase tracking-wider">How It Works</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent sm:text-4xl">Get better in three simple steps</p>
                </motion.div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl mx-auto grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {steps.map((step, index) => (
                            <motion.div 
                                key={step.name}
                                className="flex flex-col relative"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                            >
                                <div className="group p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl transition-all duration-300 hover:border-brand-secondary hover:shadow-2xl hover:shadow-brand-secondary/20 h-full flex flex-col">
                                    <dt className="flex items-center gap-x-3 text-xl font-semibold leading-7 text-white mb-4">
                                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary text-white font-bold shadow-lg">
                                            {index + 1}
                                        </span>
                                        <span className="group-hover:text-brand-secondary transition-colors">{step.name}</span>
                                    </dt>
                                    <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-400 group-hover:text-gray-300 transition-colors">
                                        <p className="flex-auto">{step.description}</p>
                                    </dd>
                                    <dd className="mt-6">
                                        <motion.img 
                                            src={step.imageUrl} 
                                            alt={step.name} 
                                            className="aspect-[3/2] w-full rounded-2xl bg-gray-800 object-cover shadow-lg border border-gray-700"
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ duration: 0.3 }}
                                        />
                                    </dd>
                                </div>
                            </motion.div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
};

const TestimonialsSection = () => {
     const testimonials = [
        { text: "ConvoCoach helped me nail my job interview. The feedback on filler words was a game-changer. I felt 10x more confident.", author: "Alex J.", role: "Project Manager" },
        { text: "As a non-native speaker, practicing small talk was always stressful. This app made it fun and I can see a real improvement in my fluency.", author: "Maria S.", role: "Software Engineer" },
     ];
    return (
         <section id="testimonials" className="py-16 sm:py-20">
             <div className="mx-auto max-w-7xl px-6 lg:px-8">
                 <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Trusted by Professionals and Students</h2>
                 </div>
                 <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                         {testimonials.map(t => (
                            <div key={t.author} className="rounded-2xl bg-gray-800 p-8 shadow-lg border border-gray-700">
                                <blockquote className="text-xl leading-8 text-gray-300">
                                    <p>“{t.text}”</p>
                                </blockquote>
                                <figcaption className="mt-8 flex items-center gap-x-4">
                                    <div>
                                        <div className="font-semibold text-white">{t.author}</div>
                                        <div className="text-gray-400">{t.role}</div>
                                    </div>
                                </figcaption>
                            </div>
                         ))}
                    </div>
                 </div>
             </div>
        </section>
    );
};

const FinalCTASection = () => {
    const { navigate } = useContext(NavigationContext);
    return (
        <section className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 py-16 sm:py-20 overflow-hidden">
            {/* Background effects */}
            <motion.div 
                className="absolute top-1/2 left-1/2 w-96 h-96 bg-brand-primary/20 rounded-full blur-3xl"
                animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 6, repeat: Infinity }}
            />
            <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center relative z-10">
                <motion.h2 
                    className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent sm:text-4xl"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Ready to Transform Your Speaking Skills?
                </motion.h2>
                <motion.p 
                    className="mt-6 text-lg leading-8 text-gray-300"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Start your first conversation today and see the difference.
                </motion.p>
                <motion.div 
                    className="mt-10 flex items-center justify-center gap-x-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <motion.button 
                        onClick={() => navigate(AppState.SELECTING_MODE)} 
                        className="relative rounded-lg bg-gradient-to-r from-brand-cta to-orange-600 px-6 py-3.5 text-base font-semibold text-white shadow-xl hover:shadow-2xl hover:shadow-brand-cta/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 transition-all overflow-hidden group"
                        whileHover={{ scale: 1.05, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <span className="relative z-10">Start Practicing Now</span>
                        <motion.div 
                            className="absolute inset-0 bg-gradient-to-r from-orange-600 to-brand-cta"
                            initial={{ x: '100%' }}
                            whileHover={{ x: 0 }}
                            transition={{ duration: 0.3 }}
                        />
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};


export const LandingPage: React.FC = () => {
  return (
    <div className="bg-gray-900">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  );
};