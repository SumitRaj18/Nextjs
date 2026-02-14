"use client";
import { useAuth } from '@/context/AuthContext';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

const Login = () => {
    const { setUser } = useAuth();
    const router = useRouter();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false); 

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    async function handleLogin() {
        setLoading(true);
        try {
            const res = await axios.post("/api/users/login", formData);
            
            if (res.data.msg === "User LoggedIn") {
                localStorage.setItem("token", res.data.token);
                localStorage.setItem("user", JSON.stringify(res.data.user));
                setUser(res.data.user);
                router.replace('/'); 
            }
        } catch (error) {
            alert(error.response?.data?.msg || "Login failed");
            console.error("Login Error:", error.response?.data || error.message);
        } finally {
            setLoading(false);
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        handleLogin();
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
                    <p className="text-gray-500 mt-2">Please enter your details to login</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <input 
                            type="email" 
                            name='email' 
                            onChange={handleChange} 
                            value={formData.email} 
                            placeholder='name@company.com' 
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            required 
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                        <input 
                            type="password" 
                            name='password' 
                            onChange={handleChange} 
                            value={formData.password} 
                            placeholder='••••••••' 
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            required 
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className={`w-full py-3 rounded-lg font-semibold text-white transition-all shadow-lg active:scale-95 ${
                            loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                        }`}
                    >
                        {loading ? "Signing in..." : "Login"}
                    </button>
                </form>

                <p className="text-center text-sm text-gray-600 mt-8">
                    Don't have an account? <Link href="/signup" className="text-blue-600 hover:underline cursor-pointer font-medium">Sign up</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;