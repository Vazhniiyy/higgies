import React from 'react';
import { Header } from './Header';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="min-h-screen bg-background text-text font-sans selection:bg-primary/20">
            <Header />
            <main className="max-w-5xl mx-auto px-4 py-8 md:px-6 md:py-12">
                {children}
            </main>
        </div>
    );
};
