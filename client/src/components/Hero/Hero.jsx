import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Calendar, MapPin, Users, Loader2 } from 'lucide-react';
import registrationService from '../../services/registrationService';
import { AuthContext } from '../../context/AuthContext';

const Hero = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [competitions, setCompetitions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Registration modal state
  const [selectedComp, setSelectedComp] = useState(null);
  const [teamName, setTeamName] = useState('');
  const [teamMembers, setTeamMembers] = useState('');
  const [regLoading, setRegLoading] = useState(false);
  const [regMessage, setRegMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchComps = async () => {
      try {
        const response = await registrationService.getCompetitions();
        if (response.success) {
          setCompetitions(response.competitions);
        }
      } catch (err) {
        console.error('Error fetching competitions:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchComps();
  }, []);

  const handleRegisterClick = (comp) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setSelectedComp(comp);
    setRegMessage({ type: '', text: '' });
  };

  const handleRegistrationSubmit = async (e) => {
    e.preventDefault();
    if (!teamName) {
      setRegMessage({ type: 'error', text: 'Team Name is required' });
      return;
    }

    setRegLoading(true);
    setRegMessage({ type: '', text: '' });

    try {
      const response = await registrationService.registerTeam(selectedComp._id, {
        teamName,
        teamMembers,
      });

      if (response.success) {
        setRegMessage({ type: 'success', text: 'Registration Successful! Check your dashboard.' });
        setTeamName('');
        setTeamMembers('');
        // Refresh competitions to show registration update if needed
        const updatedResponse = await registrationService.getCompetitions();
        if (updatedResponse.success) {
          setCompetitions(updatedResponse.competitions);
        }
        setTimeout(() => setSelectedComp(null), 2000);
      }
    } catch (err) {
      setRegMessage({
        type: 'error',
        text: err.response?.data?.message || 'Registration failed. Try again.',
      });
    } finally {
      setRegLoading(false);
    }
  };

  // Scroll to competitions list
  const scrollToEvents = () => {
    const el = document.getElementById('events-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative bg-darkBg overflow-hidden">
      {/* Background Grids and Glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-glow-radial pointer-events-none"></div>

      {/* Main Hero Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-primaryRed/10 border border-primaryRed/30 px-4 py-2 rounded-full">
              <Trophy className="h-4 w-4 text-primaryRed" />
              <span className="text-xs font-bold text-primaryRed uppercase tracking-widest">
                National Arena Season 2026
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-white leading-tight uppercase">
              INDIA'S ULTIMATE <br />
              <span className="text-primaryRed text-neon">ROBOTICS ARENA</span>
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              Build high-performance combat bots, form your ultimate crew, and compete against the finest engineering minds across regional leagues. Claim your national ranking and dominate the arena.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={scrollToEvents}
                className="w-full sm:w-auto bg-primaryRed hover:bg-secondaryRed text-white px-8 py-4 rounded font-bold uppercase tracking-wider text-sm shadow-neonRed hover:shadow-neonRedStrong transition-all duration-300"
              >
                Get Started
              </button>
              <a
                href="#disciplines"
                className="w-full sm:w-auto text-center border border-gray-800 hover:border-gray-600 bg-darkCard/50 hover:bg-darkCard text-white px-8 py-4 rounded font-bold uppercase tracking-wider text-sm transition-all"
              >
                Explore Disciplines
              </a>
            </div>
          </div>

          {/* Right Image/Mockup Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative p-2 rounded-xl border border-primaryRed/25 bg-darkCard/80 shadow-neonRed max-w-md sm:max-w-lg overflow-hidden group">
              <div className="absolute top-2 right-2 bg-primaryRed text-white font-bold text-xs uppercase tracking-widest px-2.5 py-1 rounded z-20">
                Live Arena
              </div>
              <img
                src="/robotics_arena_hero.png"
                alt="Battle bots clash in robotics arena"
                className="rounded-lg object-cover w-full h-[300px] sm:h-[380px] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-darkCard via-transparent to-transparent opacity-90"></div>
              
              {/* Overlay stats card */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-md border border-white/5 p-4 rounded-lg flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white uppercase">Active Combatants</h4>
                  <p className="text-xs text-gray-400">Join 1,240+ registered teams</p>
                </div>
                <div className="flex -space-x-2">
                  <div className="h-8 w-8 rounded-full border border-darkBg bg-primaryRed flex items-center justify-center text-[10px] font-bold text-white">B1</div>
                  <div className="h-8 w-8 rounded-full border border-darkBg bg-yellow-500 flex items-center justify-center text-[10px] font-bold text-white">B2</div>
                  <div className="h-8 w-8 rounded-full border border-darkBg bg-blue-500 flex items-center justify-center text-[10px] font-bold text-white">B3</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COMPETITIONS & LEAGUES SECTION */}
      <div id="events-section" className="bg-[#080808] border-t border-b border-darkBorder py-24 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-3 mb-16">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-wider">
              Competitions & <span className="text-primaryRed">Leagues</span>
            </h2>
            <p className="text-gray-500 text-sm max-w-xl mx-auto">
              Live tournament charts and upcoming regional battles. Click Register to draft your team.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Tournament Bracket Chart (Left) */}
            <div className="lg:col-span-5 bg-darkCard/60 border border-darkBorder p-6 rounded-lg space-y-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest border-b border-gray-800 pb-3 flex items-center">
                <span className="w-2 h-2 rounded-full bg-primaryRed mr-2 animate-ping"></span>
                Tournament Bracket ( Haryana Regionals )
              </h3>

              <div className="space-y-4">
                {/* Round 1 & Round 2 tree */}
                <div className="flex flex-col space-y-6 relative">
                  {/* Bracket Row 1 */}
                  <div className="flex items-center justify-between">
                    <div className="w-[42%] space-y-2">
                      <div className="bg-black border border-darkBorder p-2 rounded text-xs text-gray-400 font-mono">
                        [#1] Red Raptor (W)
                      </div>
                      <div className="bg-black border border-darkBorder p-2 rounded text-xs text-gray-600 font-mono">
                        [#8] Cyber Claw
                      </div>
                    </div>
                    <div className="w-[16%] flex justify-center text-primaryRed font-bold text-sm">➔</div>
                    <div className="w-[42%] bg-black border border-primaryRed/30 p-3 rounded text-xs text-white font-mono shadow-neonRed">
                      Semi-Finalist 1 <br />
                      <span className="text-[9px] text-gray-500">Red Raptor</span>
                    </div>
                  </div>

                  {/* Bracket Row 2 */}
                  <div className="flex items-center justify-between">
                    <div className="w-[42%] space-y-2">
                      <div className="bg-black border border-darkBorder p-2 rounded text-xs text-gray-600 font-mono">
                        [#4] Spark Core
                      </div>
                      <div className="bg-black border border-darkBorder p-2 rounded text-xs text-gray-400 font-mono">
                        [#5] Mech Mamba (W)
                      </div>
                    </div>
                    <div className="w-[16%] flex justify-center text-primaryRed font-bold text-sm">➔</div>
                    <div className="w-[42%] bg-black border border-primaryRed/30 p-3 rounded text-xs text-white font-mono shadow-neonRed">
                      Semi-Finalist 2 <br />
                      <span className="text-[9px] text-gray-500">Mech Mamba</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-800 pt-4 flex items-center justify-between text-xs text-gray-500">
                  <span>Grand Finale Match Date:</span>
                  <span className="font-bold text-white">July 10, 2026</span>
                </div>
              </div>
            </div>

            {/* Competitions Cards (Right) */}
            <div className="lg:col-span-7 space-y-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest border-b border-gray-800 pb-3">
                Live & Upcoming Events
              </h3>

              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 text-primaryRed animate-spin" />
                </div>
              ) : competitions.length === 0 ? (
                <div className="text-gray-500 text-center py-8">
                  No active competitions found in database.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {competitions.map((comp) => {
                    const isRegistered = user && comp.registrations.some(
                      (reg) => reg.user.toString() === user._id.toString() || reg.user === user._id
                    );

                    return (
                      <div
                        key={comp._id}
                        className={`bg-darkCard border rounded-lg p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                          isRegistered ? 'border-green-500/40' : 'border-darkBorder hover:border-primaryRed/30'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <span className="text-[10px] font-bold text-primaryRed bg-primaryRed/10 border border-primaryRed/25 px-2 py-0.5 rounded uppercase tracking-widest">
                              {comp.category}
                            </span>
                            <span className="text-xs text-gray-500 font-mono">
                              Max Crew: {comp.maxTeamSize}
                            </span>
                          </div>

                          <h4 className="text-base font-bold text-white">{comp.name}</h4>
                          <p className="text-xs text-gray-400 line-clamp-3">{comp.description}</p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-gray-800 space-y-4">
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span className="flex items-center">
                              <Calendar className="h-3.5 w-3.5 mr-1" />
                              {new Date(comp.date).toLocaleDateString()}
                            </span>
                            <span className="flex items-center">
                              <MapPin className="h-3.5 w-3.5 mr-1" />
                              {comp.location.split(',')[0]}
                            </span>
                          </div>

                          {isRegistered ? (
                            <div className="w-full text-center bg-green-500/10 text-green-400 border border-green-500/30 py-2.5 rounded text-xs uppercase tracking-wider font-bold">
                              ✓ Registered
                            </div>
                          ) : (
                            <button
                              onClick={() => handleRegisterClick(comp)}
                              className="w-full bg-primaryRed hover:bg-secondaryRed text-white py-2.5 rounded text-xs uppercase tracking-wider font-bold transition-all"
                            >
                              Register
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* REGISTRATION MODAL */}
      {selectedComp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-darkCard border border-primaryRed/30 w-full max-w-md rounded-lg overflow-hidden shadow-neonRedStrong animate-fade-in">
            <div className="bg-primaryRed/10 border-b border-primaryRed/20 px-6 py-4 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-white text-sm uppercase tracking-wider">Tournament Entry</h3>
                <p className="text-[10px] text-gray-500">{selectedComp.name}</p>
              </div>
              <button
                onClick={() => setSelectedComp(null)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleRegistrationSubmit} className="p-6 space-y-4">
              {regMessage.text && (
                <div
                  className={`p-3 rounded text-xs font-semibold ${
                    regMessage.type === 'success'
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                      : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}
                >
                  {regMessage.text}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block">
                  Team Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cyber Raptors"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2.5 text-sm rounded outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block">
                  Team Members (Comma separated names)
                </label>
                <textarea
                  placeholder="e.g. John Doe, Sarah Smith, Alex Reed"
                  rows="3"
                  value={teamMembers}
                  onChange={(e) => setTeamMembers(e.target.value)}
                  className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2.5 text-sm rounded outline-none transition-colors resize-none"
                />
                <p className="text-[10px] text-gray-600">
                  Excluding yourself. Maximum total team size is {selectedComp.maxTeamSize}.
                </p>
              </div>

              <div className="bg-black/40 border border-darkBorder p-3 rounded space-y-1 text-xs text-gray-400">
                <div className="flex justify-between">
                  <span>Registration Fee:</span>
                  <span className="font-bold text-white">999 INR</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Gateway:</span>
                  <span className="text-yellow-500 font-semibold uppercase tracking-widest text-[10px]">
                    Mock Secure Checkout
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={regLoading}
                className="w-full bg-primaryRed hover:bg-secondaryRed text-white py-3 rounded text-xs uppercase tracking-wider font-bold transition-all shadow-neonRed flex items-center justify-center space-x-2"
              >
                {regLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Processing Payment...</span>
                  </>
                ) : (
                  <span>Pay & Register Team</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hero;
