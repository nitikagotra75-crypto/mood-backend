require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');

const requiredEnvVars = ['JWT_SECRET'];
const missingEnvVars = requiredEnvVars.filter((key) => !process.env[key] || !process.env[key].trim());
 
if(missingEnvVars.length > 0){
  console.error('\n❌ Missing required enviornment variable(s):' + missingEnvVars.join(', '));
  console.error(' Create a backend/.env file (copy backend/.env.example) and set these CSSFontFeatureValuesRule.');
  console.error(' Example: JWT_SECRET = some_long_random_string\n');
  process.exit(1);
}

const app = express();

// Allow requests from the frontend (Vite dev server) and credentials for the auth token
const allowedOrigins = [
  process.env.CLIENT_URL || 'http://localhost:5174',
  'http://localhost:5173', // MoodRunner (in case it ever needs to call the API)
  'http://127.0.0.1:5174',
  'http://127.0.0.1:5173'
];

app.use(
  cors({
    origin: true,
    credentials:true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'MoodRunner API is running' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error'
  });
});

const parsedPort = parseInt(process.env.PORT,10);
const PORT = Number.isNaN(parsedPort) ? 8080 : parsedPort;
connectDB()
.then(() => {
  app.listen(PORT , '0.0.0.0' , () => {
    console.log(`MoodRunner backend running on http://localhost:${PORT}`);
  });
})
.catch((error) => {
  console.error('Failed to start server because MongoDB did not connect:' , error.message);
  process.exit(1);
});