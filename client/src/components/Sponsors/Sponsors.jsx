import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import sponsorService from '../../services/sponsorService';

const Sponsors = () => {
  // Ecosystem signup states
  const [judgeData, setJudgeData] = useState({ name: '', location: '', email: '' });
  const [volunteerData, setVolunteerData] = useState({ name: '', location: '', email: '' });
  const [memberData, setMemberData] = useState({ name: '', location: '', email: '' });

  const [loadingMap, setLoadingMap] = useState({});
  const [statusMsg, setStatusMsg] = useState({});

  const handleEcosystemSubmit = async (e, category, data, setData) => {
    e.preventDefault();
    if (!data.name || !data.email || !data.location) {
      setStatusMsg({ ...statusMsg, [category]: { type: 'error', text: 'Please fill in all fields.' } });
      return;
    }

    setLoadingMap({ ...loadingMap, [category]: true });
    setStatusMsg({ ...statusMsg, [category]: null });

    try {
      const response = await sponsorService.submitSponsor({
        name: data.name,
        email: data.email,
        location: data.location,
        category: category,
      });

      if (response.success) {
        setStatusMsg({
          ...statusMsg,
          [category]: { type: 'success', text: 'Thank you! Application submitted.' },
        });
        setData({ name: '', location: '', email: '' });
      }
    } catch (err) {
      setStatusMsg({
        ...statusMsg,
        [category]: {
          type: 'error',
          text: err.response?.data?.message || 'Submission failed. Please try again.',
        },
      });
    } finally {
      setLoadingMap({ ...loadingMap, [category]: false });
    }
  };

  return (
    <section id="sponsors" className="bg-darkBg py-24 px-4 relative">
      {/* Glow */}
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-glow-radial opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto space-y-24">
        
        {/* JOIN THE ECOSYSTEM FORMS */}
        <div className="space-y-16">
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-wider">
              Join the <span className="text-primaryRed">Ecosystem</span>
            </h2>
            <p className="text-gray-500 text-sm max-w-xl mx-auto">
              Become a sponsor/judge, volunteer at events, or join our community portal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* SPONSOR & JUDGE FORM */}
            <div className="bg-darkCard border border-darkBorder hover:border-primaryRed/20 p-6 rounded-lg flex flex-col justify-between transition-all duration-300">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-widest border-b border-gray-800 pb-3 flex justify-between items-center">
                  <span>Sponsor & Judge</span>
                  <span className="w-2 h-2 rounded-full bg-primaryRed"></span>
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Support regional challenges financially or evaluate bot mechanics as a technical judge.
                </p>
              </div>

              <form
                onSubmit={(e) => handleEcosystemSubmit(e, 'sponsor_judge', judgeData, setJudgeData)}
                className="mt-6 space-y-4"
              >
                {statusMsg['sponsor_judge'] && (
                  <p className={`text-[10px] p-2 rounded ${statusMsg['sponsor_judge'].type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                    {statusMsg['sponsor_judge'].text}
                  </p>
                )}
                <input
                  type="text"
                  placeholder="Name"
                  value={judgeData.name}
                  onChange={(e) => setJudgeData({ ...judgeData, name: e.target.value })}
                  className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2 text-xs rounded outline-none"
                  required
                />
                <input
                  type="text"
                  placeholder="Location (City)"
                  value={judgeData.location}
                  onChange={(e) => setJudgeData({ ...judgeData, location: e.target.value })}
                  className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2 text-xs rounded outline-none"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={judgeData.email}
                  onChange={(e) => setJudgeData({ ...judgeData, email: e.target.value })}
                  className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2 text-xs rounded outline-none"
                  required
                />
                <button
                  type="submit"
                  disabled={loadingMap['sponsor_judge']}
                  className="w-full bg-primaryRed hover:bg-secondaryRed text-white py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center space-x-1.5"
                >
                  {loadingMap['sponsor_judge'] ? (
                    <>
                      <Loader2 className="h-3 w-3 animate-spin" />
                      <span>Signing Up...</span>
                    </>
                  ) : (
                    <span>Sign Up</span>
                  )}
                </button>
              </form>
            </div>

            {/* VOLUNTEER FORM */}
            <div className="bg-darkCard border border-darkBorder hover:border-primaryRed/20 p-6 rounded-lg flex flex-col justify-between transition-all duration-300">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-widest border-b border-gray-800 pb-3 flex justify-between items-center">
                  <span>Volunteer</span>
                  <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Join event management crews, arena setups, safety coordination, or operations desks.
                </p>
              </div>

              <form
                onSubmit={(e) => handleEcosystemSubmit(e, 'volunteer', volunteerData, setVolunteerData)}
                className="mt-6 space-y-4"
              >
                {statusMsg['volunteer'] && (
                  <p className={`text-[10px] p-2 rounded ${statusMsg['volunteer'].type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                    {statusMsg['volunteer'].text}
                  </p>
                )}
                <input
                  type="text"
                  placeholder="Name"
                  value={volunteerData.name}
                  onChange={(e) => setVolunteerData({ ...volunteerData, name: e.target.value })}
                  className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2 text-xs rounded outline-none"
                  required
                />
                <input
                  type="text"
                  placeholder="Location (City)"
                  value={volunteerData.location}
                  onChange={(e) => setVolunteerData({ ...volunteerData, location: e.target.value })}
                  className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2 text-xs rounded outline-none"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={volunteerData.email}
                  onChange={(e) => setVolunteerData({ ...volunteerData, email: e.target.value })}
                  className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2 text-xs rounded outline-none"
                  required
                />
                <button
                  type="submit"
                  disabled={loadingMap['volunteer']}
                  className="w-full bg-primaryRed hover:bg-secondaryRed text-white py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center space-x-1.5"
                >
                  {loadingMap['volunteer'] ? (
                    <>
                      <Loader2 className="h-3 w-3 animate-spin" />
                      <span>Signing Up...</span>
                    </>
                  ) : (
                    <span>Sign Up</span>
                  )}
                </button>
              </form>
            </div>

            {/* COMMUNITY MEMBER FORM */}
            <div className="bg-darkCard border border-darkBorder hover:border-primaryRed/20 p-6 rounded-lg flex flex-col justify-between transition-all duration-300">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-widest border-b border-gray-800 pb-3 flex justify-between items-center">
                  <span>Community Member</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Discuss CAD specs, share assembly tips, get team discounts, and follow leaderboard ratings.
                </p>
              </div>

              <form
                onSubmit={(e) => handleEcosystemSubmit(e, 'community', memberData, setMemberData)}
                className="mt-6 space-y-4"
              >
                {statusMsg['community'] && (
                  <p className={`text-[10px] p-2 rounded ${statusMsg['community'].type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                    {statusMsg['community'].text}
                  </p>
                )}
                <input
                  type="text"
                  placeholder="Name"
                  value={memberData.name}
                  onChange={(e) => setMemberData({ ...memberData, name: e.target.value })}
                  className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2 text-xs rounded outline-none"
                  required
                />
                <input
                  type="text"
                  placeholder="Location (City)"
                  value={memberData.location}
                  onChange={(e) => setMemberData({ ...memberData, location: e.target.value })}
                  className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2 text-xs rounded outline-none"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={memberData.email}
                  onChange={(e) => setMemberData({ ...memberData, email: e.target.value })}
                  className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2 text-xs rounded outline-none"
                  required
                />
                <button
                  type="submit"
                  disabled={loadingMap['community']}
                  className="w-full bg-primaryRed hover:bg-secondaryRed text-white py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center space-x-1.5"
                >
                  {loadingMap['community'] ? (
                    <>
                      <Loader2 className="h-3 w-3 animate-spin" />
                      <span>Signing Up...</span>
                    </>
                  ) : (
                    <span>Sign Up</span>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* LOGO GRID */}
        <div className="border-t border-darkBorder pt-24 space-y-12">
          <div className="text-center">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">
              Institutional Partners & Sponsors
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-40 hover:opacity-75 transition-opacity duration-300">
            {/* IIT Delhi */}
            <div className="flex flex-col items-center space-y-1 group">
              <svg className="w-12 h-12 text-white group-hover:text-primaryRed transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 22h20L12 2zm0 4l6.5 13H5.5L12 6zm-1 3h2v3h-2V9zm0 5h2v2h-2v-2z"/>
              </svg>
              <span className="text-[10px] font-bold tracking-widest text-gray-400 group-hover:text-white uppercase transition-colors">IIT Delhi</span>
            </div>

            {/* IIT Ropar */}
            <div className="flex flex-col items-center space-y-1 group">
              <svg className="w-12 h-12 text-white group-hover:text-yellow-500 transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l10 6-10 6-10-6 10-6zm0 16.5l-6-3.6v-2.2l6 3.6 6-3.6v2.2l-6 3.6z"/>
              </svg>
              <span className="text-[10px] font-bold tracking-widest text-gray-400 group-hover:text-white uppercase transition-colors">IIT Ropar</span>
            </div>

            {/* IIT Kharagpur */}
            <div className="flex flex-col items-center space-y-1 group">
              <svg className="w-12 h-12 text-white group-hover:text-blue-500 transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3L2 12h3v8h14v-8h3L12 3zm0 4.5c1.38 0 2.5 1.12 2.5 2.5s-1.12 2.5-2.5 2.5-2.5-1.12-2.5-2.5 1.12-2.5 2.5-2.5z"/>
              </svg>
              <span className="text-[10px] font-bold tracking-widest text-gray-400 group-hover:text-white uppercase transition-colors">IIT Kharagpur</span>
            </div>

            {/* Robo Control */}
            <div className="flex flex-col items-center space-y-1 group">
              <svg className="w-12 h-12 text-white group-hover:text-emerald-500 transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 13H5v-2h14v2zM12 3a9 9 0 00-9 9c0 1.25.26 2.45.72 3.53l1.45-1.45A6.96 6.96 0 015 12a7 7 0 0114 0c0 .77-.13 1.5-.37 2.19l1.45 1.45c.46-1.08.72-2.28.72-3.53a9 9 0 00-9-9z"/>
              </svg>
              <span className="text-[10px] font-bold tracking-widest text-gray-400 group-hover:text-white uppercase transition-colors">Robo Control</span>
            </div>

            {/* Ether Real */}
            <div className="flex flex-col items-center space-y-1 group">
              <svg className="w-12 h-12 text-white group-hover:text-purple-500 transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 9l10 7 10-7-10-7zm0 20l-10-7 10 7 10-7-10 7z"/>
              </svg>
              <span className="text-[10px] font-bold tracking-widest text-gray-400 group-hover:text-white uppercase transition-colors">Ether Real</span>
            </div>

            {/* Cyber Corp */}
            <div className="flex flex-col items-center space-y-1 group">
              <svg className="w-12 h-12 text-white group-hover:text-cyan-400 transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/>
              </svg>
              <span className="text-[10px] font-bold tracking-widest text-gray-400 group-hover:text-white uppercase transition-colors">Cyber Corp</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Sponsors;
