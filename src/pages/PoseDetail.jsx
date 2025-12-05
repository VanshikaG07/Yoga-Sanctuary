import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Activity, Shield, Heart } from 'lucide-react';
import Section from '../components/Section';
import Button from '../components/Button';
import StepGuide from '../components/StepGuide';
import { useData } from '../context/DataContext';

const PoseDetail = () => {
    const { id } = useParams();
    const { poses } = useData();
    const pose = poses.find(p => p.id === parseInt(id));
    const [isLiked, setIsLiked] = useState(false);

    if (!pose) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-serif font-bold text-dark mb-4">Pose Not Found</h2>
                    <Link to="/">
                        <Button variant="primary">Return Home</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in pb-20">
            {/* Hero */}
            <div className="relative h-[60vh] min-h-[500px]">
                <img
                    src={pose.image}
                    alt={pose.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-secondary via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 max-w-7xl mx-auto">
                    <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
                        <ArrowLeft size={20} className="mr-2" /> Back to Poses
                    </Link>
                    <h1 className="text-5xl md:text-7xl font-serif font-bold text-dark mb-2">{pose.name}</h1>
                    <p className="text-2xl text-primary font-medium mb-6">{pose.sanskrit}</p>
                    <div className="flex items-center space-x-4">
                        <span className="px-4 py-2 bg-white/80 backdrop-blur-md rounded-full text-sm font-bold text-dark uppercase tracking-wider shadow-sm">
                            {pose.difficulty}
                        </span>
                        <button
                            onClick={() => setIsLiked(!isLiked)}
                            className={`p-3 bg-white/80 backdrop-blur-md rounded-full transition-all shadow-sm ${isLiked ? 'text-red-500 scale-110' : 'text-dark hover:text-red-500'
                                }`}
                            aria-label="Like this pose"
                        >
                            <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
                        </button>
                    </div>
                </div>
            </div>

            <Section>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">
                        <div>
                            <h2 className="text-3xl font-serif font-bold text-dark mb-6">Overview</h2>
                            <p className="text-lg text-dark/80 leading-relaxed">
                                {pose.description}
                            </p>
                        </div>

                        <div>
                            <h2 className="text-3xl font-serif font-bold text-dark mb-8">Step-by-Step Guide</h2>
                            <div className="space-y-12">
                                {pose.steps.length > 0 ? (
                                    pose.steps.map((step, index) => (
                                        <StepGuide key={index} step={step} index={index} />
                                    ))
                                ) : (
                                    <p className="text-dark/60 italic">Detailed steps coming soon.</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-dark/5 sticky top-24">
                            <h3 className="text-xl font-serif font-bold text-dark mb-6 flex items-center">
                                <Activity size={20} className="mr-2 text-primary" /> Benefits
                            </h3>
                            <ul className="space-y-3 mb-8">
                                {pose.benefits.map((benefit, i) => (
                                    <li key={i} className="flex items-start text-dark/70">
                                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 shrink-0"></span>
                                        {benefit}
                                    </li>
                                ))}
                            </ul>

                            <h3 className="text-xl font-serif font-bold text-dark mb-6 flex items-center">
                                <Shield size={20} className="mr-2 text-gold" /> Safety
                            </h3>
                            <p className="text-dark/70 text-sm leading-relaxed bg-gold/5 p-4 rounded-xl border border-gold/10">
                                {pose.safety}
                            </p>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default PoseDetail;
