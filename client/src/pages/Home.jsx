import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import Categories from '../components/Categories/Categories';
import Disciplines from '../components/Disciplines/Disciplines';
import Sponsors from '../components/Sponsors/Sponsors';
import Footer from '../components/Footer/Footer';
import { Target, Trophy, Briefcase } from 'lucide-react';

const Home = () => {
  const leaderBoard = [
    { rank: '01', team: 'Red Raptor', wins: 14, pts: 980 },
    { rank: '02', team: 'Mech Mamba', wins: 12, pts: 890 },
    { rank: '03', team: 'Spark Core', wins: 11, pts: 820 },
    { rank: '04', team: 'Hydra Claw', wins: 9, pts: 740 },
    { rank: '05', team: 'Tornado Spinner', wins: 8, pts: 690 },
  ];

  return (
    <div className="bg-darkBg min-h-screen">
      <Navbar />
      <Hero />
      <Categories />
      <Disciplines />

      {/* WHY REGISTER? THE LEAGUE ADVANTAGE & LEADERBOARD SECTION */}
      <section className="bg-darkBg py-24 px-4 border-b border-darkBorder">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Advantage Text (Left) */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-wider">
                Why Register? <br />
                <span className="text-primaryRed">The League Advantage</span>
              </h2>
              <p className="text-gray-500 text-sm max-w-xl">
                Unleash the full potential of your creations. Registration opens doors to global exposure, funding, and top rankings.
              </p>
            </div>

            <div className="space-y-8">
              {/* Point 1 */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primaryRed/10 border border-primaryRed/25 rounded-md text-primaryRed">
                  <Trophy className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white uppercase tracking-wider">National Recognition</h3>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    Earn official rank points. Every victory is recorded in the national Botleague Registry, allowing your crew to claim regional and national titles.
                  </p>
                </div>
              </div>

              {/* Point 2 */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-yellow-500/10 border border-yellow-500/25 rounded-md text-yellow-500">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white uppercase tracking-wider">Ecosystem Funding & Support</h3>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    Top-ranking teams gain access to sponsorships, free CNC machining, metal cutting services, and direct component discounts from manufacturing partners.
                  </p>
                </div>
              </div>

              {/* Point 3 */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-500/10 border border-blue-500/25 rounded-md text-blue-500">
                  <Briefcase className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white uppercase tracking-wider">Career Pathways</h3>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    Showcase your robotics, telemetry, and software engineering skills directly to tech firms, defense contractors, and research institutions looking for top talent.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Leaderboard Mockup (Right) */}
          <div className="lg:col-span-5">
            <div className="bg-darkCard border border-darkBorder p-6 rounded-lg shadow-neonRed relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primaryRed/5 rounded-full blur-xl"></div>
              
              <div className="border-b border-gray-800 pb-4 mb-6 flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest">Global Leaderboard</h3>
                  <p className="text-[10px] text-gray-500 font-mono">Updated: Real-time</p>
                </div>
                <span className="text-[10px] font-bold bg-primaryRed/10 border border-primaryRed/20 px-2 py-0.5 rounded text-primaryRed uppercase tracking-wider">
                  Season 2026
                </span>
              </div>

              <div className="space-y-4">
                {leaderBoard.map((row, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-3 rounded bg-black/40 border border-darkBorder hover:border-primaryRed/20 transition-all ${
                      idx === 0 ? 'border-primaryRed/30' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <span className={`text-xs font-mono font-bold ${idx === 0 ? 'text-primaryRed' : 'text-gray-500'}`}>
                        {row.rank}
                      </span>
                      <span className="text-xs font-bold text-white">{row.team}</span>
                    </div>

                    <div className="flex items-center space-x-8 text-xs font-mono">
                      <span className="text-gray-500">{row.wins} Wins</span>
                      <span className="font-bold text-white">{row.pts} pts</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <a
                  href="#events-section"
                  className="text-xs font-bold text-primaryRed hover:text-white uppercase tracking-widest transition-colors duration-200"
                >
                  Join the Arena & Rank Up ➔
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Sponsors />
      <Footer />
    </div>
  );
};

export default Home;
