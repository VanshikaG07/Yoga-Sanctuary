import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity } from 'lucide-react';
import Card from './Card';

const PoseCard = ({ pose }) => {
    return (
        <Card className="group hover:shadow-xl transition-all duration-500 overflow-hidden p-0 border-0 h-full flex flex-col">
            <div className="relative h-64 overflow-hidden">
                <img
                    src={pose.image}
                    alt={pose.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-dark uppercase tracking-wider">
                    {pose.difficulty}
                </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-serif font-semibold text-dark mb-1">{pose.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{pose.sanskrit}</p>
                <p className="text-dark/70 text-sm line-clamp-2 mb-4 flex-grow">
                    {pose.description}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-dark/5">
                    <div className="flex items-center space-x-2 text-dark/60 text-xs">
                        <Activity size={14} />
                        <span>{pose.benefits[0]}</span>
                    </div>
                    <Link
                        to={`/pose/${pose.id}`}
                        className="inline-flex items-center text-primary font-medium text-sm hover:text-dark transition-colors"
                    >
                        View Guide <ArrowRight size={14} className="ml-1" />
                    </Link>
                </div>
            </div>
        </Card>
    );
};

export default PoseCard;
