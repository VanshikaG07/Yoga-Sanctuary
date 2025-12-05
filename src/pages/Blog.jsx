import React from 'react';
import { Link } from 'react-router-dom';
import Section from '../components/Section';
import Card from '../components/Card';
import { useData } from '../context/DataContext';

const Blog = () => {
    const { blogPosts } = useData();

    return (
        <div className="animate-fade-in">
            <div className="bg-secondary py-20 text-center">
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-4">Wellness Journal</h1>
                <p className="text-dark/60 max-w-2xl mx-auto px-4">
                    Insights on mindfulness, health, and living a balanced life.
                </p>
            </div>

            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {blogPosts.map((post) => (
                        <Link key={post.id} to={`/blog/${post.id}`}>
                            <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 p-0 overflow-hidden h-full">
                                <div className="h-64 overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-8">
                                    <div className="text-primary text-sm font-bold uppercase tracking-wider mb-3">Wellness</div>
                                    <h3 className="text-2xl font-serif font-bold text-dark mb-4 group-hover:text-primary transition-colors">{post.title}</h3>
                                    <p className="text-dark/70 mb-6 leading-relaxed">{post.excerpt}</p>
                                    <span className="text-dark font-medium border-b border-dark/20 pb-1 group-hover:border-primary transition-colors">Read Article</span>
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>
            </Section>
        </div>
    );
};

export default Blog;
