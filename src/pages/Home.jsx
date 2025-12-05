import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Zap, Smile, Leaf } from 'lucide-react';
import Section from '../components/Section';
import Button from '../components/Button';
import Card from '../components/Card';
import FadeIn from '../components/FadeIn';
import { useData } from '../context/DataContext';

const Home = () => {
    const { poses } = useData();

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=2070&auto=format&fit=crop"
                        alt="Peaceful Yoga"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-dark/20 backdrop-blur-[2px]"></div>
                    <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-secondary"></div>
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-8 pt-20">
                    <FadeIn delay={0.2}>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white tracking-tight drop-shadow-sm">
                            Find Balance. <br /> Find Yourself.
                        </h1>
                    </FadeIn>
                    <FadeIn delay={0.4}>
                        <p className="text-xl md:text-2xl text-white/90 font-light max-w-2xl mx-auto">
                            Discover inner peace through mindful movement. A sanctuary for your body and soul.
                        </p>
                    </FadeIn>
                    <FadeIn delay={0.6}>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/classes">
                                <Button variant="cta" className="min-w-[180px]">Begin Your Journey</Button>
                            </Link>
                            <Link to="/about">
                                <Button variant="outline" className="text-white border-white hover:bg-white hover:text-dark min-w-[180px]">
                                    Explore Yoga Paths
                                </Button>
                            </Link>
                        </div>
                    </FadeIn>
                </div>
            </div>

            {/* Why Yoga Section */}
            <Section className="relative z-10 -mt-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { icon: Heart, title: "Stress Relief", desc: "Calm your mind and reduce anxiety." },
                        { icon: Zap, title: "Strength Building", desc: "Build lean muscle and core power." },
                        { icon: Smile, title: "Mental Clarity", desc: "Sharpen focus and awareness." },
                        { icon: Leaf, title: "Emotional Balance", desc: "Find harmony within yourself." }
                    ].map((item, index) => (
                        <FadeIn key={index} delay={index * 0.1} direction="up">
                            <Card className="text-center hover:-translate-y-2 transition-transform duration-300 h-full">
                                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                                    <item.icon size={24} />
                                </div>
                                <h3 className="text-lg font-serif font-semibold text-dark mb-2">{item.title}</h3>
                                <p className="text-dark/60 text-sm">{item.desc}</p>
                            </Card>
                        </FadeIn>
                    ))}
                </div>
            </Section>

            {/* Categories Section */}
            <Section>
                <FadeIn className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark mb-4">Explore Yoga Categories</h2>
                    <p className="text-dark/60 max-w-2xl mx-auto">Find the perfect practice for your needs, from gentle flows to powerful strength building.</p>
                </FadeIn>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        { name: "Beginner Flow", image: "/images/beginner-flow.png" },
                        { name: "Morning Energy", image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1999&auto=format&fit=crop" },
                        { name: "Flexibility", image: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=1926&auto=format&fit=crop" },
                        { name: "Meditation & Breath", image: "https://th.bing.com/th/id/OIP.PUjtoaaU5qpdJnki9GrlywHaEo?w=271&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.4&pid=1.7&rm=3&ucfimg=1" },
                        { name: "Stress Relief", image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1527&auto=format&fit=crop" },
                        { name: "Weight Loss", image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=2069&auto=format&fit=crop" }
                    ].map((cat, index) => (
                        <FadeIn key={index} delay={index * 0.1}>
                            <Link to="/classes" className="group relative h-64 rounded-2xl overflow-hidden shadow-md block">
                                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-dark/30 group-hover:bg-dark/40 transition-colors"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <h3 className="text-2xl font-serif font-bold text-white tracking-wide">{cat.name}</h3>
                                </div>
                            </Link>
                        </FadeIn>
                    ))}
                </div>
            </Section>

            {/* Pose of the Day */}
            {poses && poses.length > 0 && (
                <Section className="bg-white/50 rounded-3xl my-16">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="w-full md:w-1/2">
                            <FadeIn direction="right">
                                <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-4/5">
                                    <img
                                        src={poses[0].image}
                                        alt="Pose of the Day"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold text-dark uppercase tracking-widest">
                                        Pose of the Day
                                    </div>
                                </div>
                            </FadeIn>
                        </div>
                        <div className="w-full md:w-1/2 space-y-6">
                            <FadeIn direction="left" delay={0.2}>
                                <h2 className="text-4xl md:text-5xl font-serif font-bold text-dark">{poses[0].name}</h2>
                                <p className="text-xl text-primary font-medium">{poses[0].sanskrit}</p>
                                <p className="text-lg text-dark/70 leading-relaxed">
                                    {poses[0].description}
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {poses[0].benefits.map((benefit, i) => (
                                        <span key={i} className="px-4 py-2 bg-secondary rounded-full text-sm text-dark/80 border border-dark/5">
                                            {benefit}
                                        </span>
                                    ))}
                                </div>
                                <Link to={`/pose/${poses[0].id}`}>
                                    <Button variant="primary" className="mt-4">Learn This Pose</Button>
                                </Link>
                            </FadeIn>
                        </div>
                    </div>
                </Section>
            )}

            {/* Newsletter */}
            <Section className="text-center py-24">
                <FadeIn direction="up">
                    <div className="max-w-3xl mx-auto bg-dark text-white rounded-3xl p-12 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
                                <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
                            </svg>
                        </div>

                        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 relative z-10">Join Our Wellness Club</h2>
                        <p className="text-white/70 mb-8 relative z-10">Get weekly yoga tips, meditation guides, and exclusive content delivered to your inbox.</p>

                        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto relative z-10">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="grow px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:bg-white/20 transition-colors"
                            />
                            <Button variant="cta" className="whitespace-nowrap">Subscribe</Button>
                        </form>
                    </div>
                </FadeIn>
            </Section>
        </div>
    );
};

export default Home;
