const Competition = require('../models/Competition');
const { sendCompetitionRegistrationEmail } = require('../services/emailService');
const { processPayment } = require('../services/paymentService');


const getCompetitions = async (req, res, next) => {
  try {
    const competitions = await Competition.find({}).sort({ date: 1 });
    res.json({
      success: true,
      competitions,
    });
  } catch (error) {
    next(error);
  }
};


const createCompetition = async (req, res, next) => {
  try {
    const { name, description, category, location, maxTeamSize, date } = req.body;

    if (!name || !description || !category) {
      res.status(400);
      throw new Error('Please provide name, description, and category');
    }

    const competition = await Competition.create({
      name,
      description,
      category,
      location,
      maxTeamSize,
      date,
    });

    res.status(201).json({
      success: true,
      competition,
    });
  } catch (error) {
    next(error);
  }
};


const deleteCompetition = async (req, res, next) => {
  try {
    const competition = await Competition.findById(req.params.id);

    if (competition) {
      await competition.deleteOne();
      res.json({ success: true, message: 'Competition removed' });
    } else {
      res.status(404);
      throw new Error('Competition not found');
    }
  } catch (error) {
    next(error);
  }
};


const registerForCompetition = async (req, res, next) => {
  try {
    const { teamName, teamMembers } = req.body;
    const competition = await Competition.findById(req.params.id);

    if (!competition) {
      res.status(404);
      throw new Error('Competition not found');
    }

    if (competition.registrationStatus !== 'open') {
      res.status(400);
      throw new Error('Registration for this competition is closed');
    }

    
    const isAlreadyRegistered = competition.registrations.some(
      (reg) => reg.user.toString() === req.user._id.toString()
    );

    if (isAlreadyRegistered) {
      res.status(400);
      throw new Error('You have already registered a team for this competition');
    }

   
    const parsedMembers = Array.isArray(teamMembers)
      ? teamMembers
      : teamMembers
      ? teamMembers.split(',').map((m) => m.trim())
      : [];

    if (parsedMembers.length + 1 > competition.maxTeamSize) {
      res.status(400);
      throw new Error(`Team size exceeds maximum allowed size of ${competition.maxTeamSize}`);
    }

    
    const fee = 999;
    try {
      await processPayment(fee, 'card_mock_123');
    } catch (payErr) {
      res.status(400);
      throw new Error(`Payment failed: ${payErr.message}`);
    }

    
    competition.registrations.push({
      user: req.user._id,
      teamName,
      teamMembers: parsedMembers,
    });

    await competition.save();

    // Send confirmation email
    try {
      await sendCompetitionRegistrationEmail(req.user, competition, teamName);
    } catch (emailErr) {
      console.error('Failed to send registration email:', emailErr.message);
    }

    res.status(201).json({
      success: true,
      message: 'Successfully registered for competition!',
      competition,
    });
  } catch (error) {
    next(error);
  }
};


const getUserRegistrations = async (req, res, next) => {
  try {
    
    const competitions = await Competition.find({
      'registrations.user': req.user._id,
    });

    // Map output to return team details alongside competition
    const myRegistrations = competitions.map((comp) => {
      const reg = comp.registrations.find((r) => r.user.toString() === req.user._id.toString());
      return {
        competitionId: comp._id,
        competitionName: comp.name,
        category: comp.category,
        date: comp.date,
        location: comp.location,
        teamName: reg.teamName,
        teamMembers: reg.teamMembers,
        registeredAt: reg.registeredAt,
      };
    });

    res.json({
      success: true,
      registrations: myRegistrations,
    });
  } catch (error) {
    next(error);
  }
};


const getAllRegistrations = async (req, res, next) => {
  try {
    // Find all competitions that have registrations, populate the user details
    const competitions = await Competition.find({ 'registrations.0': { $exists: true } })
      .populate('registrations.user', 'name email');

    const allRegistrations = [];
    competitions.forEach((comp) => {
      comp.registrations.forEach((reg) => {
        allRegistrations.push({
          _id: reg._id,
          competitionName: comp.name,
          category: comp.category,
          date: comp.date,
          teamName: reg.teamName,
          teamMembers: reg.teamMembers,
          registeredBy: reg.user ? reg.user.name : 'Unknown',
          userEmail: reg.user ? reg.user.email : 'Unknown',
          registeredAt: reg.registeredAt,
        });
      });
    });

    res.json({
      success: true,
      registrations: allRegistrations,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCompetitions,
  createCompetition,
  deleteCompetition,
  registerForCompetition,
  getUserRegistrations,
  getAllRegistrations,
};
