import React, { useContext } from 'react';
import { ChatBubblesIcon, BriefcaseIcon, ChartIcon, WaveformIcon } from './icons';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { NavigationContext } from '../App';
import { AppState } from '../types';


const HeroSection = () => (
    <section className="bg-gray-900 pt-28 md:pt-32">
         <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-brand-primary/10 to-transparent"></div>
        <div className="relative py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-12">
            <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-5xl lg:text-6xl text-white">
                Speak with Confidence. Master Conversation with Your AI Partner.
            </h1>
            <p className="mb-8 text-lg font-normal lg:text-xl sm:px-16 lg:px-48 text-gray-400">
                ConvoCoach is your personal speaking gym. Get instant, private feedback on your fluency, clarity, and vocabulary. No pressure, just improvement.
            </p>
            <div className="mt-12 px-4">
                <div className="relative mx-auto border-gray-800 bg-gray-800 border-[8px] rounded-t-xl h-[172px] w-full max-w-[301px] md:h-[294px] md:max-w-[512px]">
                    <div className="rounded-xl overflow-hidden h-[156px] md:h-[278px] bg-gray-900 p-2 space-y-2">
                         <div className="flex justify-start"><div className="p-2 rounded-lg bg-gray-700 text-sm w-3/4">That's a very interesting point.</div></div>
                         <div className="flex justify-end"><div className="p-2 rounded-lg bg-brand-primary text-white text-sm w-3/4">Well, in my last project, I...</div></div>
                         <div className="flex justify-end"><div className="p-2 rounded-lg bg-brand-primary/50 text-gray-300 text-sm w-1/2">I found that...</div></div>
                    </div>
                </div>
                <div className="relative mx-auto bg-gray-700 rounded-b-xl rounded-t-sm h-[17px] w-full max-w-[351px] md:h-[21px] md:max-w-[597px] flex justify-center items-center">
                    <div className="absolute -bottom-5 w-20 h-20 rounded-full bg-gray-800 border-4 border-gray-700 flex items-center justify-center">
                        <div className="w-10 h-10 bg-brand-secondary rounded-full animate-pulse"></div>
                    </div>
                </div>
            </div>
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
    return (
        <section id="features" className="bg-gray-900 pt-24 pb-16 sm:pt-28 sm:pb-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-brand-secondary">Practice Smarter</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Everything you need to improve</p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-5xl">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
                        {features.map((feature) => (
                            <div key={feature.title} className="bg-gray-800/50 border border-gray-700 rounded-xl p-8 transition-all duration-300 hover:border-brand-secondary hover:shadow-2xl hover:shadow-brand-secondary/10 transform hover:-translate-y-1">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-primary">
                                    <feature.icon className="h-7 w-7 text-white" aria-hidden="true" />
                                </div>
                                <h3 className="mt-6 text-xl font-bold text-white">{feature.title}</h3>
                                <p className="mt-4 text-base leading-7 text-gray-400">{feature.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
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
        <section id="how-it-works" className="py-16 sm:py-20">
             <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-brand-secondary">How It Works</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Get better in three simple steps</p>
                </div>
                 <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl mx-auto grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {steps.map((step) => (
                            <div key={step.name} className="flex flex-col p-6 bg-gray-800/50 border border-gray-700 rounded-xl transition-all duration-300 hover:border-brand-secondary/50 hover:shadow-2xl hover:shadow-brand-secondary/10">
                                <dt className="flex items-center gap-x-3 text-xl font-semibold leading-7 text-white">
                                    {step.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-400">
                                    <p className="flex-auto">{step.description}</p>
                                </dd>
                                <dd className="mt-6">
                                    <img src={step.imageUrl} alt={step.name} className="aspect-[3/2] w-full rounded-2xl bg-gray-800 object-cover shadow-lg" />
                                </dd>
                            </div>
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
        <section className="bg-gray-800/50 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to Transform Your Speaking Skills?</h2>
                <p className="mt-6 text-lg leading-8 text-gray-300">Start your first conversation today and see the difference.</p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                    <button onClick={() => navigate(AppState.SELECTING_MODE)} className="rounded-md bg-brand-cta px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 transition-colors">
                        Start Practicing Now
                    </button>
                </div>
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