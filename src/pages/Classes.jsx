import React, { useState } from 'react';
import { Clock, BarChart } from 'lucide-react';
import Section from '../components/Section';
import Card from '../components/Card';
import Button from '../components/Button';
import { useData } from '../context/DataContext';

const Classes = () => {
    const { classes } = useData();
    const [filter, setFilter] = useState('All');

    const filteredClasses = filter === 'All'
        ? classes
        : classes.filter(c => c.level === filter);

    return (
        <div className="animate-fade-in">
            <div className="bg-secondary py-20 text-center">
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-4">Find Your Flow</h1>
                <p className="text-dark/60 max-w-2xl mx-auto px-4">
                    Discover classes that match your energy, experience, and goals.
                </p>
            </div>

            <Section>
                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {['All', 'Beginner', 'Intermediate', 'Advanced', 'All Levels'].map((level) => (
                        <button
                            key={level}
                            onClick={() => setFilter(level)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === level
                                ? 'bg-dark text-white shadow-lg'
                                : 'bg-white text-dark/70 hover:bg-dark/5'
                                }`}
                        >
                            {level}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredClasses.map((cls) => (
                        <Card key={cls.id} className="group hover:-translate-y-1 transition-transform duration-300 overflow-hidden p-0">
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={cls.image}
                                    alt={cls.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-dark uppercase tracking-wider">
                                    {cls.focus}
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-serif font-bold text-dark mb-2">{cls.title}</h3>
                                <p className="text-sm text-dark/60 mb-4 leading-relaxed">{cls.description}</p>
                                <div className="flex items-center space-x-4 text-sm text-dark/60 mb-6">
                                    <div className="flex items-center">
                                        <Clock size={16} className="mr-1" />
                                        {cls.time}
                                    </div>
                                    <div className="flex items-center">
                                        <BarChart size={16} className="mr-1" />
                                        {cls.level}
                                    </div>
                                </div>
                                <Button
                                    variant="outline"
                                    className="w-full justify-center"
                                    onClick={() => alert(`Starting ${cls.title}! This feature will be available soon with video classes.`)}
                                >
                                    Start Class
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </Section>
        </div>
    );
};

export default Classes;
