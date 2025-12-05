import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Section from '../components/Section';
import Button from '../components/Button';
import { useData } from '../context/DataContext';

const BlogDetail = () => {
    const { id } = useParams();
    const { blogPosts } = useData();
    const post = blogPosts.find(p => p.id === parseInt(id));

    if (!post) {
        return (
            <Section className="text-center py-20">
                <h1 className="text-3xl font-serif font-bold text-dark mb-4">Article Not Found</h1>
                <Link to="/blog">
                    <Button variant="primary">Back to Blog</Button>
                </Link>
            </Section>
        );
    }

    return (
        <div className="animate-fade-in">
            <div className="relative h-96 overflow-hidden">
                <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-dark/40"></div>
            </div>

            <Section className="max-w-4xl mx-auto -mt-20 relative z-10">
                <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
                    <Link to="/blog" className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors mb-6">
                        <ArrowLeft size={20} />
                        <span>Back to Blog</span>
                    </Link>

                    <div className="flex items-center gap-4 text-sm text-dark/60 mb-6">
                        <span>{post.author}</span>
                        <span>•</span>
                        <span>{post.date}</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-6">
                        {post.title}
                    </h1>

                    <p className="text-xl text-dark/80 mb-8 leading-relaxed">
                        {post.excerpt}
                    </p>

                    <div className="prose prose-lg max-w-none">
                        <p className="text-dark/70 leading-relaxed mb-6">
                            {post.content}
                        </p>

                        <h2 className="text-2xl font-serif font-bold text-dark mt-8 mb-4">
                            Key Takeaways
                        </h2>
                        <ul className="space-y-2 text-dark/70">
                            <li>Practice mindfulness daily for better mental clarity</li>
                            <li>Consistency is more important than intensity</li>
                            <li>Listen to your body and honor its needs</li>
                            <li>Create a dedicated space for your practice</li>
                        </ul>

                        <h2 className="text-2xl font-serif font-bold text-dark mt-8 mb-4">
                            Getting Started
                        </h2>
                        <p className="text-dark/70 leading-relaxed mb-6">
                            Whether you're new to yoga or looking to deepen your practice, remember that every journey begins with a single step. Start where you are, use what you have, and do what you can. The most important thing is to show up on your mat with an open heart and mind.
                        </p>
                    </div>

                    <div className="mt-12 pt-8 border-t border-dark/10">
                        <Link to="/classes">
                            <Button variant="primary">Explore Our Classes</Button>
                        </Link>
                    </div>
                </div>
            </Section>

            {/* Related Posts */}
            <Section className="bg-secondary/50">
                <h2 className="text-3xl font-serif font-bold text-dark mb-8 text-center">
                    Continue Reading
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {blogPosts.filter(p => p.id !== post.id).slice(0, 3).map((relatedPost) => (
                        <Link
                            key={relatedPost.id}
                            to={`/blog/${relatedPost.id}`}
                            className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
                        >
                            <div className="h-48 overflow-hidden">
                                <img
                                    src={relatedPost.image}
                                    alt={relatedPost.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-lg font-serif font-bold text-dark mb-2 group-hover:text-primary transition-colors">
                                    {relatedPost.title}
                                </h3>
                                <p className="text-sm text-dark/60">{relatedPost.excerpt}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </Section>
        </div>
    );
};

export default BlogDetail;
