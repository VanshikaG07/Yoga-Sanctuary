import React from 'react';
import Section from '../components/Section';
import Card from '../components/Card';
import { useData } from '../context/DataContext';

const Trainers = () => {
    const { trainers } = useData();

    return (
        <div className="animate-fade-in">
            <div className="bg-secondary py-20 text-center">
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-4">Our Guides</h1>
                <p className="text-dark/60 max-w-2xl mx-auto px-4">
                    Experienced instructors dedicated to your growth and well-being.
                </p>
            </div>

            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {trainers.map((trainer) => (
                        <Card key={trainer.id} className="flex flex-col md:flex-row gap-6 items-center md:items-start p-8">
                            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shrink-0 border-4 border-white shadow-lg">
                                <img
                                    src={trainer.image}
                                    alt={trainer.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="text-center md:text-left space-y-3">
                                <h3 className="text-2xl font-serif font-bold text-dark">{trainer.name}</h3>
                                <p className="text-primary font-medium uppercase tracking-wider text-sm">{trainer.specialty}</p>
                                <div className="h-px w-12 bg-dark/10 mx-auto md:mx-0 my-4"></div>
                                <p className="text-dark/70 italic font-serif text-lg">"{trainer.quote}"</p>
                            </div>
                        </Card>
                    ))}
                </div>
            </Section>
        </div>
    );
};

export default Trainers;
