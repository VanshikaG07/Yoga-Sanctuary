import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-secondary pt-16 pb-8 border-t border-dark/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link to="/" className="text-2xl font-serif font-bold text-dark">
                            Yoga<span className="text-primary">Sanctuary</span>
                        </Link>
                        <p className="text-dark/70 text-sm leading-relaxed">
                            A peaceful online sanctuary for the soul. Find balance, inner peace, and strength through mindful movement.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-dark/60 hover:text-primary transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="text-dark/60 hover:text-primary transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="text-dark/60 hover:text-primary transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-dark/60 hover:text-primary transition-colors"><Youtube size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif font-semibold text-dark mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><Link to="/classes" className="text-dark/70 hover:text-primary transition-colors text-sm">Classes</Link></li>
                            <li><Link to="/trainers" className="text-dark/70 hover:text-primary transition-colors text-sm">Trainers</Link></li>
                            <li><Link to="/blog" className="text-dark/70 hover:text-primary transition-colors text-sm">Wellness Blog</Link></li>
                            <li><Link to="/about" className="text-dark/70 hover:text-primary transition-colors text-sm">About Us</Link></li>
                            <li><Link to="/contact" className="text-dark/70 hover:text-primary transition-colors text-sm">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Classes */}
                    <div>
                        <h4 className="font-serif font-semibold text-dark mb-6">Popular Classes</h4>
                        <ul className="space-y-3">
                            <li><Link to="/classes" className="text-dark/70 hover:text-primary transition-colors text-sm">Morning Flow</Link></li>
                            <li><Link to="/classes" className="text-dark/70 hover:text-primary transition-colors text-sm">Power Yoga</Link></li>
                            <li><Link to="/classes" className="text-dark/70 hover:text-primary transition-colors text-sm">Deep Stretch</Link></li>
                            <li><Link to="/classes" className="text-dark/70 hover:text-primary transition-colors text-sm">Meditation</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-serif font-semibold text-dark mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-dark/70 text-sm">
                                <MapPin size={18} className="mt-0.5 shrink-0" />
                                <span>123 Serenity Lane, Wellness Valley, CA 90210</span>
                            </li>
                            <li className="flex items-center space-x-3 text-dark/70 text-sm">
                                <Phone size={18} className="shrink-0" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center space-x-3 text-dark/70 text-sm">
                                <Mail size={18} className="shrink-0" />
                                <span>hello@yogasanctuary.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-dark/10 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-dark/50 text-xs text-center md:text-left">
                        &copy; {new Date().getFullYear()} YogaSanctuary. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="text-dark/50 hover:text-dark text-xs">Privacy Policy</a>
                        <a href="#" className="text-dark/50 hover:text-dark text-xs">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
