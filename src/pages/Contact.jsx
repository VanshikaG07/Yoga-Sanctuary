import React from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import Card from '../components/Card';
import { MapPin, Mail, Phone } from 'lucide-react';

const Contact = () => {
    return (
        <div className="animate-fade-in">
            <div className="bg-secondary py-20 text-center">
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-4">Get in Touch</h1>
                <p className="text-dark/60 max-w-2xl mx-auto px-4">
                    We'd love to hear from you. Reach out with any questions or just to say hello.
                </p>
            </div>

            <Section>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <Card className="p-8 md:p-12">
                        <h2 className="text-2xl font-serif font-bold text-dark mb-6">Send us a Message</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-dark/70">First Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-white border-2 border-dark/20 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-dark/70">Last Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-white border-2 border-dark/20 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-dark/70">Email</label>
                                <input type="email" className="w-full px-4 py-3 rounded-xl bg-white border-2 border-dark/20 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-dark/70">Message</label>
                                <textarea rows="4" className="w-full px-4 py-3 rounded-xl bg-white border-2 border-dark/20 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"></textarea>
                            </div>
                            <Button variant="primary" className="w-full justify-center">Send Message</Button>
                        </form>
                    </Card>

                    {/* Info & Map */}
                    <div className="space-y-8">
                        <div className="grid grid-cols-1 gap-6">
                            <Card className="flex items-center p-6 space-x-4">
                                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-serif font-bold text-dark">Visit Us</h3>
                                    <p className="text-dark/60 text-sm">123 Serenity Lane, Wellness Valley, CA</p>
                                </div>
                            </Card>
                            <Card className="flex items-center p-6 space-x-4">
                                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary shrink-0">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="font-serif font-bold text-dark">Email Us</h3>
                                    <p className="text-dark/60 text-sm">hello@yogasanctuary.com</p>
                                </div>
                            </Card>
                            <Card className="flex items-center p-6 space-x-4">
                                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary shrink-0">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-serif font-bold text-dark">Call Us</h3>
                                    <p className="text-dark/60 text-sm">+1 (555) 123-4567</p>
                                </div>
                            </Card>
                        </div>

                        {/* Map Embed Placeholder */}
                        <div className="h-64 rounded-2xl overflow-hidden shadow-md bg-secondary flex items-center justify-center">
                            <p className="text-dark/40 font-medium">Map Embed Placeholder</p>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default Contact;
