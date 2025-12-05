import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({ children, variant = 'primary', className, ...props }) => {
    const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-primary text-dark hover:bg-opacity-90 shadow-lg hover:shadow-xl hover:-translate-y-0.5 focus:ring-primary",
        secondary: "bg-secondary text-dark border border-dark/10 hover:bg-sand/50 shadow-sm hover:shadow-md focus:ring-secondary",
        outline: "bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-dark focus:ring-primary",
        ghost: "bg-transparent text-dark hover:bg-dark/5 focus:ring-dark",
        cta: "bg-gold text-dark hover:bg-opacity-90 shadow-lg hover:shadow-xl hover:-translate-y-0.5 focus:ring-gold"
    };

    return (
        <button
            className={twMerge(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
