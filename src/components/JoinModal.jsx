import React, { useState } from 'react';
import { X } from 'lucide-react';
import Button from './Button';

const JoinModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        experience: 'beginner'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Welcome ${formData.name}! We'll send you class information at ${formData.email}`);
        onClose();
        setFormData({ name: '', email: '', experience: 'beginner' });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative">
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-dark/40 hover:text-dark transition-colors"
                    aria-label="Close modal"
                >
                    <X size={24} />
                </button>

                <h2 className="text-3xl font-serif font-bold text-dark mb-2">Join Our Community</h2>
                <p className="text-dark/60 mb-6">Start your yoga journey with us today</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-dark mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border-2 border-dark/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            placeholder="Enter your name"
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-dark mb-2">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border-2 border-dark/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            placeholder="your@email.com"
                        />
                    </div>

                    <div>
                        <label htmlFor="experience" className="block text-sm font-medium text-dark mb-2">
                            Experience Level
                        </label>
                        <select
                            id="experience"
                            value={formData.experience}
                            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border-2 border-dark/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        >
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                        </select>
                    </div>

                    <Button type="submit" variant="primary" className="w-full justify-center mt-6">
                        Get Started
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default JoinModal;
