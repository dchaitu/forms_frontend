import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="flex flex-col min-h-screen font-sans">
            {/* Navbar */}
            <nav className="flex justify-between items-center px-8 py-4 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
                <div className="flex items-center gap-2">
                    <img src="/images/forms_logo.png" alt="Logo" className="w-8 h-8" />
                    <span className="text-xl font-bold text-gray-800 tracking-tight">Forms</span>
                </div>
                <div className="space-x-4">
                    <Link to="/login">
                        <button className="px-5 py-2 text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">
                            Log In
                        </button>
                    </Link>
                    <Link to="/register">
                        <button className="px-5 py-2 text-sm font-medium text-white bg-brand-600 rounded-full hover:bg-brand-700 transition-all shadow-md hover:shadow-lg">
                            Sign Up
                        </button>
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="flex-grow flex items-center justify-center bg-gradient-to-br from-brand-50 via-white to-purple-50">
                <div className="max-w-4xl mx-auto px-6 py-20 text-center animate-slide-up">
                    <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
                        Build forms <span className="text-brand-600">better</span> and <span className="text-brand-600">faster</span>.
                    </h1>
                    <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Create beautiful forms, share them with a link, and analyze responses in real-time. The simplest way to gather data.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/register">
                            <button className="px-8 py-4 text-lg font-semibold text-white bg-brand-600 rounded-lg hover:bg-brand-700 transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-brand-500/30 w-full sm:w-auto">
                                Get Started for Free
                            </button>
                        </Link>
                        <Link to="/response/demo"> {/* Placeholder for a demo or learn more */}
                            <button className="px-8 py-4 text-lg font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all w-full sm:w-auto">
                                View Demo
                            </button>
                        </Link>
                    </div>

                    {/* Feature Highlights (Simple visual cue) */}
                    <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center mb-4 text-brand-600 text-2xl">⚡</div>
                            <h3 className="font-bold text-gray-900 mb-2">Lightning Fast</h3>
                            <p className="text-gray-600 text-sm">Drag and drop questions to build forms in seconds, not hours.</p>
                        </div>
                        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 text-blue-600 text-2xl">📊</div>
                            <h3 className="font-bold text-gray-900 mb-2">Real-time Data</h3>
                            <p className="text-gray-600 text-sm">Watch responses roll in instantly with beautiful visual analytics.</p>
                        </div>
                        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 text-purple-600 text-2xl">🎨</div>
                            <h3 className="font-bold text-gray-900 mb-2">Custom Themes</h3>
                            <p className="text-gray-600 text-sm">Make it yours with custom colors, images, and fonts.</p>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="bg-white border-t border-gray-100 py-8 text-center text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} Forms Clone. All rights reserved.
            </footer>
        </div>
    );
};

export default LandingPage;
