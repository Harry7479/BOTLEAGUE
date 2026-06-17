const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  teamName: {
    type: String,
    required: [true, 'Please provide a team name'],
    trim: true,
  },
  teamMembers: {
    type: [String],
    default: [],
  },
  registeredAt: {
    type: Date,
    default: Date.now,
  },
});

const competitionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a competition name'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
    },
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      trim: true,
    },
    location: {
      type: String,
      default: 'TBD',
    },
    maxTeamSize: {
      type: Number,
      default: 5,
    },
    registrationStatus: {
      type: String,
      enum: ['open', 'closed'],
      default: 'open',
    },
    date: {
      type: Date,
      default: Date.now,
    },
    registrations: [registrationSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Competition', competitionSchema);
