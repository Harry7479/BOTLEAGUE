import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import registrationService from '../services/registrationService';
import authService from '../services/authService';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { User, Trophy, Settings, Calendar, MapPin, Loader2, Sparkles } from 'lucide-react';

const Dashboard = () => {
  const { user, loading, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('registrations');
  const [registrations, setRegistrations] = useState([]);
  const [regLoading, setRegLoading] = useState(true);

  // Edit Profile Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });
  const [profileLoading, setProfileLoading] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    } else if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    const fetchMyRegs = async () => {
      if (!user) return;
      try {
        const response = await registrationService.getMyRegistrations();
        if (response.success) {
          setRegistrations(response.registrations);
        }
      } catch (err) {
        console.error('Error fetching registrations:', err);
      } finally {
        setRegLoading(false);
      }
    };
    fetchMyRegs();
  }, [user]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    setProfileMessage({ type: '', text: '' });

    try {
      const response = await authService.updateUserProfile({
        name,
        email,
        password: password || undefined,
      });

      if (response.success) {
        setProfileMessage({ type: 'success', text: 'Profile updated successfully!' });
        setPassword('');
        // We could refresh context, but simple message is robust
      }
    } catch (err) {
      setProfileMessage({
        type: 'error',
        text: err.response?.data?.message || 'Failed to update profile.',
      });
    } finally {
      setProfileLoading(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="bg-darkBg min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-primaryRed animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-darkBg min-h-screen flex flex-col justify-between">
      <Navbar />

      <div className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-12">
        {/* Header Block */}
        <div className="bg-darkCard border border-darkBorder p-8 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primaryRed/5 rounded-full blur-2xl"></div>
          
          <div className="flex items-center space-x-4">
            <div className="p-4 bg-primaryRed/10 border border-primaryRed/25 rounded-md text-primaryRed">
              <User className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider">{user.name}</h1>
              <p className="text-xs text-gray-500 font-mono">Role: {user.role.toUpperCase()} | Email: {user.email}</p>
            </div>
          </div>

          <div className="flex space-x-4 w-full md:w-auto">
            <button
              onClick={() => setActiveTab('registrations')}
              className={`flex-1 md:flex-initial px-5 py-3 rounded text-xs uppercase tracking-wider font-bold transition-all ${
                activeTab === 'registrations'
                  ? 'bg-primaryRed text-white shadow-neonRed'
                  : 'bg-black border border-darkBorder text-gray-400 hover:text-white'
              }`}
            >
              <span className="flex items-center justify-center">
                <Trophy className="h-3.5 w-3.5 mr-1.5" />
                Registrations
              </span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex-1 md:flex-initial px-5 py-3 rounded text-xs uppercase tracking-wider font-bold transition-all ${
                activeTab === 'settings'
                  ? 'bg-primaryRed text-white shadow-neonRed'
                  : 'bg-black border border-darkBorder text-gray-400 hover:text-white'
              }`}
            >
              <span className="flex items-center justify-center">
                <Settings className="h-3.5 w-3.5 mr-1.5" />
                Profile Settings
              </span>
            </button>
          </div>
        </div>

        {/* Tab Contents */}
        {activeTab === 'registrations' ? (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-white uppercase tracking-widest border-b border-gray-800 pb-3">
              Your Registered Combat Teams
            </h2>

            {regLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 text-primaryRed animate-spin" />
              </div>
            ) : registrations.length === 0 ? (
              <div className="bg-darkCard border border-darkBorder p-12 text-center rounded-lg space-y-4">
                <Sparkles className="h-8 w-8 text-gray-600 mx-auto" />
                <p className="text-gray-400 text-sm">You haven't registered for any tournament events yet.</p>
                <button
                  onClick={() => navigate('/')}
                  className="bg-primaryRed hover:bg-secondaryRed text-white px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider"
                >
                  View Arena Schedules
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {registrations.map((reg, idx) => (
                  <div key={idx} className="bg-darkCard border border-darkBorder hover:border-primaryRed/20 p-6 rounded-lg space-y-4 transition-all duration-300">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] font-bold text-primaryRed bg-primaryRed/10 border border-primaryRed/25 px-2 py-0.5 rounded uppercase tracking-widest">
                        {reg.category}
                      </span>
                      <span className="text-[10px] text-gray-500 font-mono">
                        Registered: {new Date(reg.registeredAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-white">{reg.competitionName}</h3>
                      <p className="text-xs text-gray-500 mt-1 font-mono">Team: <span className="text-white font-bold">{reg.teamName}</span></p>
                    </div>

                    {reg.teamMembers && reg.teamMembers.length > 0 && (
                      <div className="space-y-1 bg-black/40 border border-darkBorder p-3 rounded text-xs">
                        <span className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">Crew Members:</span>
                        <p className="text-gray-400 font-mono">{reg.teamMembers.join(', ')}</p>
                      </div>
                    )}

                    <div className="pt-4 border-t border-gray-800 flex justify-between text-xs text-gray-400">
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1 text-primaryRed" />
                        {new Date(reg.date).toLocaleDateString()}
                      </span>
                      <span className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1 text-primaryRed" />
                        {reg.location.split(',')[0]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-2xl bg-darkCard border border-darkBorder p-8 rounded-lg space-y-6">
            <h2 className="text-lg font-bold text-white uppercase tracking-widest border-b border-gray-800 pb-3">
              Profile Settings
            </h2>

            <form onSubmit={handleProfileUpdate} className="space-y-4">
              {profileMessage.text && (
                <div
                  className={`p-3 rounded text-xs font-semibold ${
                    profileMessage.type === 'success'
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                      : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}
                >
                  {profileMessage.text}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2.5 text-xs rounded outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  Email (read-only)
                </label>
                <input
                  type="email"
                  disabled
                  value={email}
                  className="w-full bg-black/40 border border-darkBorder text-gray-600 px-3 py-2.5 text-xs rounded outline-none cursor-not-allowed"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  New Security Passkey
                </label>
                <input
                  type="password"
                  placeholder="Leave empty to keep current passkey"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2.5 text-xs rounded outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={profileLoading}
                className="bg-primaryRed hover:bg-secondaryRed text-white px-6 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all shadow-neonRed flex items-center space-x-1.5"
              >
                {profileLoading ? (
                  <>
                    <Loader2 className="h-3 w-3 animate-spin" />
                    <span>Updating...</span>
                  </>
                ) : (
                  <span>Update Profile</span>
                )}
              </button>
            </form>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;
