import React from 'react';
import { Wind, AlertCircle } from 'lucide-react';

const StepGuide = ({ step, index }) => {
    return (
        <div className="flex flex-col md:flex-row gap-8 items-center mb-16 last:mb-0">
            <div className={`w-full md:w-1/2 ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                <div className="relative rounded-2xl overflow-hidden shadow-lg group">
                    <img
                        src={step.image}
                        alt={`Step ${index + 1}`}
                        className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center font-serif font-bold text-xl text-dark shadow-sm">
                        {index + 1}
                    </div>
                </div>
            </div>

            <div className={`w-full md:w-1/2 space-y-6 ${index % 2 !== 0 ? 'md:order-1' : ''}`}>
                <h3 className="text-2xl font-serif font-semibold text-dark">Step {index + 1}</h3>
                <p className="text-lg text-dark/80 leading-relaxed">
                    {step.instruction}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-primary/10 p-4 rounded-xl border border-primary/20">
                        <div className="flex items-center space-x-2 text-primary font-medium mb-2">
                            <Wind size={18} />
                            <span>Breath Cue</span>
                        </div>
                        <p className="text-sm text-dark/70">{step.breath}</p>
                    </div>

                    <div className="bg-gold/10 p-4 rounded-xl border border-gold/20">
                        <div className="flex items-center space-x-2 text-yellow-700 font-medium mb-2">
                            <AlertCircle size={18} />
                            <span>Avoid Mistake</span>
                        </div>
                        <p className="text-sm text-dark/70">{step.mistake}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StepGuide;
