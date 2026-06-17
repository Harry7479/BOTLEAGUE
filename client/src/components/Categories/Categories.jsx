import React from 'react';
import { Shield, Zap, Award, Target } from 'lucide-react';

const Categories = () => {
  const categories = [
    {
      id: 'm4-minis',
      title: 'M4 Minis',
      subtitle: 'Stealth & Compact Power',
      description: 'Miniature combat bots weighing under 3kg. Fast-paced battles showcasing agility, wedge designs, and high-rpm lifters.',
      icon: <Shield className="h-8 w-8 text-yellow-500" />,
      tagColor: 'border-yellow-500/20 text-yellow-500',
    },
    {
      id: 'junior-innovators',
      title: 'Junior Innovators',
      subtitle: 'Young Minds, Big Ideas',
      description: 'Open category for school and high school students. Designing autonomous obstacle course solvers and smart home systems.',
      icon: <Zap className="h-8 w-8 text-cyan-400" />,
      tagColor: 'border-cyan-400/20 text-cyan-400',
    },
    {
      id: 'young-engineers',
      title: 'Young Engineers',
      subtitle: 'Heavyweight Metal Clash',
      description: 'College level battle bot combat. Up to 15kg spinners, vertical crushers, and pneumatic flippers clashing for glory.',
      icon: <Award className="h-8 w-8 text-primaryRed" />,
      tagColor: 'border-primaryRed/20 text-primaryRed',
    },
    {
      id: 'robo-minds',
      title: 'Robo Minds',
      subtitle: 'Autonomous AI Navigation',
      description: 'Solving complex grids, line follow tracks, and mazes using advanced sensor arrays, PID loops, and computer vision.',
      icon: <Target className="h-8 w-8 text-emerald-400" />,
      tagColor: 'border-emerald-400/20 text-emerald-400',
    },
  ];

  return (
    <section id="categories" className="bg-darkBg py-24 px-4 relative border-b border-darkBorder">
      <div className="absolute top-1/2 left-3/4 -translate-y-1/2 w-[400px] h-[400px] bg-glow-gold pointer-events-none opacity-30"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-wider">
            Tournament <span className="text-yellow-500">Categories</span>
          </h2>
          <p className="text-gray-500 text-sm max-w-xl mx-auto">
            Choose your battle tier. From micro combatants to autonomous grid-solvers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-darkCard/80 border border-darkBorder p-6 rounded-lg space-y-6 hover:border-yellow-500/30 hover:shadow-neonGold transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="p-3 bg-black/40 border border-darkBorder inline-block rounded-md">
                  {cat.icon}
                </div>
                <div>
                  <span className={`text-[10px] font-bold uppercase tracking-widest border px-2 py-0.5 rounded ${cat.tagColor}`}>
                    {cat.subtitle}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-2">{cat.title}</h3>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-900">
                <a
                  href="#events-section"
                  className="text-xs text-white hover:text-yellow-500 font-bold uppercase tracking-widest flex items-center space-x-1 transition-colors duration-200"
                >
                  <span>Explore Events</span>
                  <span>➔</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
