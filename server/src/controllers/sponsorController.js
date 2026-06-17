const Sponsor = require('../models/Sponsor');


const createSponsor = async (req, res, next) => {
  try {
    const { name, email, location, category } = req.body;

    if (!name || !email || !location || !category) {
      res.status(400);
      throw new Error('Please fill in all fields (name, email, location, category)');
    }

    const sponsor = await Sponsor.create({
      name,
      email,
      location,
      category,
    });

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully! Our team will contact you shortly.',
      sponsor,
    });
  } catch (error) {
    next(error);
  }
};


const getSponsors = async (req, res, next) => {
  try {
    const sponsors = await Sponsor.find({}).sort({ createdAt: -1 });
    res.json({
      success: true,
      sponsors,
    });
  } catch (error) {
    next(error);
  }
};


const updateSponsorStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const sponsor = await Sponsor.findById(req.params.id);

    if (sponsor) {
      sponsor.status = status || sponsor.status;
      const updatedSponsor = await sponsor.save();
      res.json({
        success: true,
        sponsor: updatedSponsor,
      });
    } else {
      res.status(404);
      throw new Error('Ecosystem registration not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSponsor,
  getSponsors,
  updateSponsorStatus,
};
