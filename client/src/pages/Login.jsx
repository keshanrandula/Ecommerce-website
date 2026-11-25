import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { Sparkles } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide email and password');
      return;
    }

    const role = email.includes('admin') ? 'admin' : email.includes('artisan') ? 'artisan' : 'user';
    login({
      _id: `user-${Date.now()}`,
      name: email.split('@')[0],
      email,
      role,
      token: 'mock-jwt-token'
    });

    if (role === 'artisan') navigate('/artisan/dashboard');
    else if (role === 'admin') navigate('/admin/dashboard');
    else navigate('/');
  };

  const quickDemoLogin = (role) => {
    login({
      _id: `demo-${role}`,
      name: `Demo ${role.toUpperCase()}`,
      email: `${role}@craftvibe.com`,
      role,
      token: 'demo-jwt-token'
    });
    if (role === 'artisan') navigate('/artisan/dashboard');
    else if (role === 'admin') navigate('/admin/dashboard');
    else navigate('/');
  };

  return (
    <div className="py-16 max-w-md mx-auto px-4">
      <div className="bg-white p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-6">
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto mb-3 shadow-md">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Sign In to CraftVibe</h1>
          <p className="text-xs text-gray-500 mt-1">Access your artisan studio or shopper account</p>
        </div>

        {error && <p className="text-xs text-rose-600 text-center font-semibold">{error}</p>}

        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="elena@terraclay.com"
            required
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
          <Button type="submit" size="md" className="w-full">
            Sign In
          </Button>
        </form>

        {/* Quick Demo Role Logins */}
        <div className="pt-4 border-t border-stone-100">
          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 text-center mb-2">
            One-Click Demo Roles
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => quickDemoLogin('user')}
              className="py-1.5 px-2 bg-stone-100 hover:bg-stone-200 text-stone-700 text-[11px] font-bold rounded-xl"
            >
              Shopper
            </button>
            <button
              onClick={() => quickDemoLogin('artisan')}
              className="py-1.5 px-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-xl"
            >
              Artisan
            </button>
            <button
              onClick={() => quickDemoLogin('admin')}
              className="py-1.5 px-2 bg-amber-50 hover:bg-amber-100 text-amber-800 text-[11px] font-bold rounded-xl"
            >
              Admin
            </button>
          </div>
        </div>

        <p className="text-xs text-center text-gray-500">
          Don't have an account?{' '}
          <Link to="/register" className="text-emerald-700 font-bold hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}
