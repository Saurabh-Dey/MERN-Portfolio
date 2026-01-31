const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB Connection Error:', err));

// Routes configuration (Placeholder)
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Import Routes
const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/project');
const educationRoutes = require('./routes/education');
const personalInfoRoutes = require('./routes/personalInfo');
const uploadRoutes = require('./routes/upload');
const technologyRoutes = require('./routes/technology');
const workExperienceRoutes = require('./routes/workExperience');

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/education', educationRoutes);
app.use('/api/info', personalInfoRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/technologies', technologyRoutes);
app.use('/api/work-experience', workExperienceRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
