import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {API_BASE_URL, siteKey} from '../constants/constants';
import ReCAPTCHA from "react-google-recaptcha";

const RegistrationPage = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [fullName, setFullName] = useState('');
    const [password, setPassword] = useState('');
    const [picUrl, setPicUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [captchaToken, setCaptchaToken] = useState(null);
    const navigate = useNavigate();
    const recaptchaRef = useRef(null);

    const handleCaptchaChange = (token) => {
        setCaptchaToken(token);
    };

    const handleSignUp = async (e) => {
        e.preventDefault();
        if (!captchaToken) {
            setError("Please complete the CAPTCHA.");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await fetch(`${API_BASE_URL}/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username,
                    fullname: fullName,
                    email_address: email,
                    password,
                    pic_url: picUrl,
                    recaptcha_token:captchaToken
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to register');
            }

            navigate('/login');
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
            recaptchaRef.current.reset();
            setCaptchaToken(null);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 font-sans p-4">
            <div className="max-w-md w-full p-8 bg-white rounded-2xl shadow-xl border border-gray-100 animate-slide-up">
                <div className="text-center mb-6">
                    <Link to="/" className="inline-block mb-2">
                        <img src="/images/forms_logo.png" alt="Logo" className="w-10 h-10 mx-auto" />
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Create your account</h1>
                    <p className="text-gray-500 text-sm mt-1">Start building beautiful forms today.</p>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSignUp} className="space-y-4">
                    <div className="space-y-1">
                        <label className="block text-gray-700 text-sm font-medium text-left" htmlFor="username">
                            Username
                        </label>
                        <input
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all text-gray-700 bg-white focus:bg-white text-sm"
                            id="username"
                            type="text"
                            placeholder="admin"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="block text-gray-700 text-sm font-medium text-left" htmlFor="fullName">
                            Full Name
                        </label>
                        <input
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all text-gray-700 bg-white focus:bg-white text-sm"
                            id="fullName"
                            type="text"
                            placeholder="Administrator"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="block text-gray-700 text-sm font-medium text-left" htmlFor="email">
                            Email
                        </label>
                        <input
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all text-gray-700 bg-white focus:bg-white text-sm"
                            id="email"
                            type="email"
                            placeholder="admin@admin.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="block text-gray-700 text-sm font-medium text-left" htmlFor="password">
                            Password
                        </label>
                        <input
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all text-gray-700 bg-white focus:bg-white text-sm"
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="block text-gray-700 text-sm font-medium text-left" htmlFor="picUrl">
                            Profile Picture URL <span className="text-gray-400">(Optional)</span>
                        </label>
                        <input
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all text-gray-700 bg-white focus:bg-white text-sm"
                            id="picUrl"
                            type="text"
                            placeholder="https://example.com/me.jpg"
                            value={picUrl}
                            onChange={(e) => setPicUrl(e.target.value)}
                        />
                    </div>

                    <div className="flex justify-center py-2">
                        <ReCAPTCHA
                            ref={recaptchaRef}
                            sitekey={siteKey}
                            onChange={handleCaptchaChange}
                        />
                    </div>

                    <button
                        className={`w-full py-3 px-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-lg shadow-lg hover:shadow-brand-500/30 transition-all transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link
                        to="/login"
                        className="font-semibold text-brand-600 hover:text-brand-800 transition-colors"
                    >
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default RegistrationPage;
