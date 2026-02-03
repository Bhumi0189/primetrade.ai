'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, Sparkles, Shield, Zap, Users } from 'lucide-react';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200"></div>
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600 absolute top-0 left-0"></div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center animate-slideUp">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md mb-6">
              <Sparkles className="text-yellow-500" size={20} />
              <span className="text-sm font-semibold text-gray-700">Frontend Developer Intern Assignment</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-6">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                PrimeTrade.ai
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
              A modern task management system with authentication and real-time updates.
              <br />
              <span className="text-lg text-gray-500">Built with Next.js, TypeScript, and modern best practices.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/auth/signup"
                className="group bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                Get Started
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                href="/auth/login"
                className="bg-white/80 backdrop-blur-sm text-gray-700 px-8 py-4 rounded-xl font-semibold hover:shadow-xl hover:bg-white transition-all duration-300 border border-gray-200"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Key Features
          </h2>
          <p className="text-gray-600 text-lg">Everything you need for efficient task management</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 hover:-translate-y-2 animate-scaleIn"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl text-white group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-xl mb-2 text-gray-800">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack Section */}
      <div className="bg-white/50 backdrop-blur-sm py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Built with Modern Tech
            </h2>
            <p className="text-gray-600 text-lg">Cutting-edge technologies for optimal performance</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-blue-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <Zap className="text-white" size={24} />
                </div>
                <h3 className="font-bold text-2xl text-blue-900">Frontend</h3>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-blue-600" size={18} />
                  Next.js 14 with App Router
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-blue-600" size={18} />
                  TypeScript for type safety
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-blue-600" size={18} />
                  TailwindCSS for styling
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-blue-600" size={18} />
                  React Hook Form + Validation
                </li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-purple-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-600 rounded-lg">
                  <Shield className="text-white" size={24} />
                </div>
                <h3 className="font-bold text-2xl text-purple-900">Backend</h3>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-purple-600" size={18} />
                  Node.js + Express.js
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-purple-600" size={18} />
                  MongoDB with Mongoose
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-purple-600" size={18} />
                  JWT authentication
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-purple-600" size={18} />
                  bcryptjs password hashing
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Credentials */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-10 shadow-2xl text-white">
          <div className="flex items-center gap-3 mb-6">
            <Users size={32} />
            <h2 className="text-3xl font-bold">Try Demo Accounts</h2>
          </div>
          <p className="text-blue-100 mb-8 text-lg">
            Jump right in and explore the app with these pre-configured accounts:
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
              <p className="font-bold text-xl mb-3">Account 1</p>
              <p className="text-blue-100 mb-1">📧 john@example.com</p>
              <p className="text-blue-100">🔑 Password123</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
              <p className="font-bold text-xl mb-3">Account 2</p>
              <p className="text-blue-100 mb-1">📧 jane@example.com</p>
              <p className="text-blue-100">🔑 Password123</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 mb-2">Built with ☕ and code for PrimeTrade.ai</p>
          <p className="text-gray-500 text-sm">Frontend Developer Intern Assignment</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </main>
  );
}

const features = [
  {
    title: 'Secure Authentication',
    description: 'JWT-based authentication with password hashing and protected routes',
    icon: <Shield size={24} />,
  },
  {
    title: 'Task Management',
    description: 'Full CRUD operations for tasks with search, filter, and status management',
    icon: <CheckCircle2 size={24} />,
  },
  {
    title: 'User Profiles',
    description: 'View and update user profile information with validation',
    icon: <Users size={24} />,
  },
  {
    title: 'Responsive Design',
    description: 'Beautiful UI that works seamlessly on all devices',
    icon: <Sparkles size={24} />,
  },
  {
    title: 'Form Validation',
    description: 'Client and server-side validation with clear error messages',
    icon: <CheckCircle2 size={24} />,
  },
  {
    title: 'Real-time Feedback',
    description: 'Loading states, error handling, and success notifications',
    icon: <Zap size={24} />,
  },
];
