const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Route files
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const sponsorRoutes = require('./routes/sponsorRoutes');
const contactRoutes = require('./routes/contactRoutes');
const competitionRoutes = require('./routes/competitionRoutes');

// Middleware files
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// Enable CORS
app.use(cors());

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve local static uploads folder
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/sponsors', sponsorRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/competitions', competitionRoutes);

// Base route for API check
app.get('/', (req, res) => {
  res.json({ success: true, message: 'Botleague API running...' });
});

// Error handlers
app.use(notFound);
app.use(errorHandler);

module.exports = app;
