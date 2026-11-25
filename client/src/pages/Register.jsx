import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { Sparkles } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [craft, setCraft] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    login({
      _id: `user-${Date.now()}`,
      name,
      email,
      role,
      craft: role === 'artisan' ? craft : undefined,
      token: 'mock-jwt-token'
    });

    if (role === 'artisan') navigate('/artisan/dashboard');
    else navigate('/');
  };

  return (
    <div className="py-16 max-w-md mx-auto px-4">
      <div className="bg-white p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-6">
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto mb-3 shadow-md">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Create an Account</h1>
          <p className="text-xs text-gray-500 mt-1">Join as an art collector or apply as an artisan maker</p>
        </div>

        {/* Role toggle */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-stone-100 rounded-2xl">
          <button
            type="button"
            onClick={() => setRole('user')}
            className={`py-2 text-xs font-bold rounded-xl transition ${
              role === 'user' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Shopper / Collector
          </button>
          <button
            type="button"
            onClick={() => setRole('artisan')}
            className={`py-2 text-xs font-bold rounded-xl transition ${
              role === 'artisan' ? 'bg-emerald-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Artisan Maker
          </button>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <Input
            label="Your Name or Studio Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Elena Rostova"
            required
          />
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

          {role === 'artisan' && (
            <Input
              label="Primary Craft Discipline"
              value={craft}
              onChange={(e) => setCraft(e.target.value)}
              placeholder="e.g. Stoneware Ceramics, Wild Silk Weaving"
              required
            />
          )}

          <Button type="submit" size="md" className="w-full">
            {role === 'artisan' ? 'Open Artisan Studio' : 'Register Account'}
          </Button>
        </form>

        <p className="text-xs text-center text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-emerald-700 font-bold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
