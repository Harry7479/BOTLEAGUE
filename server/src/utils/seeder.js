const Competition = require('../models/Competition');

const seedCompetitions = async () => {
  try {
    const count = await Competition.countDocuments();
    if (count > 0) {
      console.log('Database already has competitions. Seeding skipped.');
      return;
    }

    const sampleCompetitions = [
      {
        name: 'Haryana Regionals - Mashup',
        description: 'India\'s ultimate mini battle-bots showdown. Face off in a 3x3m steel arena with traps and active hazards.',
        category: 'M4 Minis',
        location: 'Gurugram Arena, Sector 29',
        maxTeamSize: 5,
        registrationStatus: 'open',
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 15), // 15 days from now
      },
      {
        name: 'Bengaluru Regionals - Spark',
        description: 'High-speed autonomous navigation challenge. Program your line follower to complete complex grids and loops.',
        category: 'Line Follower',
        location: 'Kanteerava Indoor Stadium',
        maxTeamSize: 3,
        registrationStatus: 'open',
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30), // 30 days from now
      },
      {
        name: 'Gurugram Regionals - Hustle',
        description: 'Heavyweight battle bots destruction arena. Spinners, flippers, and vertical crushers clash for the top rank.',
        category: 'Robo War',
        location: 'Leisure Valley Ground',
        maxTeamSize: 7,
        registrationStatus: 'open',
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 45), // 45 days from now
      },
      {
        name: 'Delhi Regionals - RC Nitro',
        description: 'Obstacle and dirt track racing for custom RC cars. Speed, drift, and jumps will determine the champion.',
        category: 'RC Racing',
        location: 'Dwarka Sports Complex',
        maxTeamSize: 4,
        registrationStatus: 'open',
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 60), // 60 days from now
      }
    ];

    await Competition.insertMany(sampleCompetitions);
    console.log('Default competitions seeded successfully!');
  } catch (error) {
    console.error('Error seeding competitions:', error.message);
  }
};

module.exports = seedCompetitions;
