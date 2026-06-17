import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Cpu, Loader2, KeyRound, Mail, User } from 'lucide-react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

const Register = () => {
  const { user, register, loading, error } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState('');

  // Redirect if already authenticated
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');

    if (!name || !email || !password || !confirmPassword) {
      setLocalError('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }

    const res = await register(name, email, password);
    if (res.success) {
      if (res.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    }
  };

  return (
    <div className="bg-darkBg min-h-screen flex flex-col justify-between">
      <Navbar />

      <div className="flex-grow flex items-center justify-center px-4 py-16 relative">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-glow-radial opacity-25 pointer-events-none"></div>

        <div className="w-full max-w-md bg-darkCard border border-darkBorder hover:border-primaryRed/30 rounded-lg overflow-hidden shadow-neonRed transition-all duration-300">
          <div className="p-8 space-y-6">
            
            {/* Header */}
            <div className="text-center space-y-2">
              <div className="flex justify-center">
                <Cpu className="h-10 w-10 text-primaryRed" />
              </div>
              <h2 className="text-2xl font-extrabold uppercase text-white tracking-widest">
                Arena <span className="text-primaryRed">Register</span>
              </h2>
              <p className="text-xs text-gray-500">Draft your crew. Begin your journey to the arena leaderboard.</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {(localError || error) && (
                <div className="p-3 bg-red-500/10 text-red-400 border border-red-500/20 rounded text-xs font-semibold">
                  {localError || error}
                </div>
              )}

              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  Pilot Full Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500">
                    <User className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sanuj Yadav"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white pl-10 pr-3 py-3 text-xs rounded outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500">
                    <Mail className="h-4 w-4" />
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="pilot@botleague.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white pl-10 pr-3 py-3 text-xs rounded outline-none transition-colors"
                  />
                </div>
                <p className="text-[9px] text-gray-600">
                  Tip: Emails containing "admin" automatically receive admin access.
                </p>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  Security Passkey
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500">
                    <KeyRound className="h-4 w-4" />
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="Min. 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white pl-10 pr-3 py-3 text-xs rounded outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  Confirm Passkey
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500">
                    <KeyRound className="h-4 w-4" />
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white pl-10 pr-3 py-3 text-xs rounded outline-none transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primaryRed hover:bg-secondaryRed text-white py-3 rounded text-xs font-bold uppercase tracking-wider transition-all shadow-neonRed flex items-center justify-center space-x-1.5"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-3 w-3 animate-spin" />
                    <span>Creating Profile...</span>
                  </>
                ) : (
                  <span>Register Pilot</span>
                )}
              </button>
            </form>

            <div className="border-t border-gray-900 pt-6 text-center text-xs text-gray-500">
              Already a registered pilot?{' '}
              <Link to="/login" className="text-primaryRed hover:underline font-semibold">
                Access Terminal ➔
              </Link>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Register;
