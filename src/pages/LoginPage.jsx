import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import {API_BASE_URL, siteKey} from '../constants/constants';
import ReCAPTCHA from "react-google-recaptcha";

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { setUser } = useUser();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [captchaToken, setCaptchaToken] = useState(null);
    const navigate = useNavigate();
    const recaptchaRef = useRef(null);

    const handleCaptchaChange = (token) => {
        setCaptchaToken(token);
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!captchaToken) {
            setError("Please complete the CAPTCHA.");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            localStorage.removeItem("access_token");

            const response = await fetch(`${API_BASE_URL}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username:username,
                    password:password,
                    recaptcha_token:captchaToken
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || 'Failed to login');
            }

            const userData = await response.json();
            localStorage.setItem("access_token", userData.access_token);
            console.log("userData ", userData);
            setUser(userData);
            // const userId = userData.user_id;
            navigate(`/home`);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
            recaptchaRef.current.reset(); // Reset captcha after attempt
            setCaptchaToken(null);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 font-sans">
            <div className="max-w-md w-full p-8 bg-white rounded-2xl shadow-xl border border-gray-100 animate-fade-in">
                <div className="text-center mb-8">
                    <Link to="/" className="inline-block mb-4">
                        <img src="/images/forms_logo.png" alt="Logo" className="w-12 h-12 mx-auto" />
                    </Link>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome back</h1>
                    <p className="text-gray-500 mt-2">Please enter your details to sign in.</p>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2 text-left" htmlFor="username">
                            Username
                        </label>
                        <input
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all text-gray-700 bg-gray-50 focus:bg-white"
                            id="username"
                            type="text"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-gray-700 text-sm font-semibold" htmlFor="password">
                                Password
                            </label>
                            <a href="#" className="text-xs text-brand-600 hover:text-brand-800 font-medium">Forgot password?</a>
                        </div>

                        <input
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all text-gray-700 bg-gray-50 focus:bg-white"
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="flex justify-center">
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
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-gray-600">
                    Don't have an account?{' '}
                    <Link
                        to="/register"
                        className="font-semibold text-brand-600 hover:text-brand-800 transition-colors"
                    >
                        Sign up for free
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;