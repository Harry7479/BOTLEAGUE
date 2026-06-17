import React from 'react';
import { Bot, Navigation, Play, Radio, Eye, Sword } from 'lucide-react';

const Disciplines = () => {
  const disciplines = [
    {
      name: 'Robo Race',
      description: 'Manually controlled bots navigating complex tracks with speed bumps, bridges, sand traps, and tight curves.',
      icon: <Bot className="h-6 w-6 text-red-500" />,
      tag: 'Obstacle Course',
    },
    {
      name: 'Line Follower',
      description: 'Fully autonomous line solvers running on black/white tracks with intersections, loops, and sharp angles.',
      icon: <Navigation className="h-6 w-6 text-blue-500" />,
      tag: 'Autonomous PID',
    },
    {
      name: 'RC Racing',
      description: 'High-speed RC buggy racing on dirt and artificial tracks. Drifts, jumps, and racing lines are everything.',
      icon: <Play className="h-6 w-6 text-green-500" />,
      tag: 'Speed Trial',
    },
    {
      name: 'Drone Racing',
      description: 'FPV and manual drone pilots navigating vertical hoops, ring tunnels, and slalom flags in a 3D arena.',
      icon: <Radio className="h-6 w-6 text-yellow-500" />,
      tag: '3D Airspace',
    },
    {
      name: 'Robo Hockey',
      description: 'Two manually operated bots on each team attempting to score goals using a puck in a custom ice-like board.',
      icon: <Eye className="h-6 w-6 text-purple-500" />,
      tag: 'Team Combat',
    },
    {
      name: 'Robo War',
      description: 'Full weaponized metal combats. active spinning blades, vertical drums, and hydraulic hammers clashing.',
      icon: <Sword className="h-6 w-6 text-orange-500" />,
      tag: 'Full Destruction',
    },
  ];

  return (
    <section id="disciplines" className="bg-[#080808] py-24 px-4 border-b border-darkBorder">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-wider">
            Arena <span className="text-primaryRed">Disciplines</span>
          </h2>
          <p className="text-gray-500 text-sm max-w-xl mx-auto">
            Explore the diversity of robotic engineering. Build for speed, autonomous accuracy, or heavy combat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {disciplines.map((disc, idx) => (
            <div
              key={idx}
              className="bg-darkCard border border-darkBorder hover:border-primaryRed/30 p-6 rounded-lg space-y-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-neonRed"
            >
              <div className="flex justify-between items-center">
                <div className="p-3 bg-black border border-darkBorder rounded-md">
                  {disc.icon}
                </div>
                <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest border border-gray-800 px-2 py-0.5 rounded-full bg-black/30">
                  {disc.tag}
                </span>
              </div>

              <h3 className="text-base font-bold text-white uppercase tracking-wider pt-2">{disc.name}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{disc.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Disciplines;
