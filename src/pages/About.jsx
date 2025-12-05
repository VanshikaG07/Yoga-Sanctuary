import React from 'react';
import Section from '../components/Section';

const About = () => {
    return (
        <div className="animate-fade-in">
            <div className="relative py-32 flex items-center justify-center bg-dark overflow-hidden">
                <div className="absolute inset-0 opacity-40">
                    <img
                        src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1527&auto=format&fit=crop"
                        alt="About Background"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">Our Story</h1>
                    <p className="text-xl text-white/80 max-w-2xl mx-auto">Healing minds and bodies through movement.</p>
                </div>
            </div>

            <Section className="max-w-4xl">
                <div className="prose prose-lg mx-auto text-dark/80 font-light">
                    <p className="text-2xl font-serif text-dark mb-8 leading-relaxed">
                        YogaSanctuary was born from a simple belief: that everyone deserves a space to find peace, balance, and connection within themselves.
                    </p>
                    <p className="mb-6">
                        Founded in 2024, we set out to create a digital haven where the ancient wisdom of yoga meets modern accessibility. We believe that yoga is not just about physical flexibility, but about emotional resilience and mental clarity.
                    </p>
                    <p className="mb-6">
                        Our mission is to make the transformative power of yoga accessible to everyone, everywhere. Whether you are taking your first breath on the mat or have been practicing for years, our sanctuary is open to you.
                    </p>
                    <h3 className="text-2xl font-serif text-dark mt-12 mb-6">Our Philosophy</h3>
                    <p>
                        We believe in "Ahimsa" (non-violence) towards oneself. Our classes and guides are designed to be gentle, encouraging, and devoid of judgment. We encourage you to listen to your body, honor your limits, and celebrate your journey.
                    </p>
                </div>
            </Section>
        </div>
    );
};

export default About;
