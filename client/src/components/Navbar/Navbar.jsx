import React, { useState, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ShieldAlert, Cpu } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Categories', path: '/#categories' },
    { name: 'Disciplines', path: '/#disciplines' },
    { name: 'Sponsors', path: '/#sponsors' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleScrollToSection = (path) => {
    setIsOpen(false);
    if (path.startsWith('/#')) {
      const id = path.substring(2);
      if (location.pathname !== '/') {
        navigate('/');
        // Wait for landing page to mount
        setTimeout(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      } else {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(path);
    }
  };

  return (
    <nav className="sticky top-0 z-50 glassmorphism border-b border-darkBorder">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 text-white group">
              <Cpu className="h-8 w-8 text-primaryRed group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-extrabold text-2xl tracking-wider text-white hover:text-primaryRed transition-colors duration-300">
                BOT<span className="text-primaryRed text-neon">LEAGUE</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleScrollToSection(link.path)}
                  className="text-gray-400 hover:text-white font-medium text-sm transition-colors duration-300 uppercase tracking-widest"
                >
                  {link.name}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4 border-l border-gray-800 pl-6">
              {user ? (
                <>
                  {user.role === 'admin' && (
                    <Link
                      to="/admin"
                      className="flex items-center text-xs bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-3 py-1.5 rounded uppercase tracking-wider font-semibold transition-all"
                    >
                      <ShieldAlert className="h-4 w-4 mr-1" />
                      Admin
                    </Link>
                  )}
                  <Link
                    to="/dashboard"
                    className="text-sm text-gray-300 hover:text-white font-medium uppercase tracking-wider"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="bg-primaryRed/10 hover:bg-primaryRed text-primaryRed hover:text-white border border-primaryRed/30 px-4 py-2 rounded text-sm uppercase tracking-wider font-semibold transition-all duration-300"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-gray-400 hover:text-white text-sm font-medium uppercase tracking-wider"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-primaryRed hover:bg-secondaryRed text-white px-5 py-2.5 rounded text-sm uppercase tracking-wider font-semibold shadow-neonRed hover:shadow-neonRedStrong transition-all duration-300"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-950 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glassmorphism border-t border-darkBorder animate-fade-in">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleScrollToSection(link.path)}
                className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-400 hover:text-white hover:bg-primaryRed/5 transition-colors uppercase tracking-wider"
              >
                {link.name}
              </button>
            ))}
            <div className="border-t border-gray-800 my-4 pt-4 px-3 space-y-3">
              {user ? (
                <>
                  {user.role === 'admin' && (
                    <Link
                      to="/admin"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-center bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 py-2.5 rounded uppercase tracking-wider font-bold text-sm"
                    >
                      <ShieldAlert className="h-4 w-4 mr-2" />
                      Admin Control
                    </Link>
                  )}
                  <Link
                    to="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="block text-center text-gray-300 hover:text-white py-2.5 text-base font-medium uppercase tracking-wider"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full bg-primaryRed text-white py-3 rounded text-sm uppercase tracking-wider font-bold transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="block text-center text-gray-400 hover:text-white py-2 text-base font-medium uppercase tracking-wider"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="block text-center bg-primaryRed text-white py-3 rounded text-sm uppercase tracking-wider font-bold shadow-neonRed"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
