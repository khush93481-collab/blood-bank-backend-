const express = require('express');
const cors = require('cors');
const errorHandler = require('./middlewares/errorHandler');
const userRoutes = require('./routes/userRoutes');
const campRoutes = require('./routes/campRoutes');
const donorRoutes = require('./routes/donorRoutes');
const emergencyRequestRoutes = require('./routes/emergencyRequestRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const auditLogRoutes = require('./routes/auditLogRoutes');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

const app = express();

// Allowed frontend origins
const allowedOrigins = [
  'https://blood-camp-frontend.onrender.com',
  'http://localhost:5173',
  'http://localhost:3000',
];

// Also allow FRONTEND_URL from env, if you set one
if (process.env.FRONTEND_URL) {
  allowedOrigins.push(process.env.FRONTEND_URL);
}

// Middleware
app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/camps', campRoutes);
app.use('/api/donors', donorRoutes);
app.use('/api/emergency-requests', emergencyRequestRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/audit-logs', auditLogRoutes);

// Swagger API Docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Test Route
app.get('/', (req, res) => {
  res.json({ message: 'Server is running!' });
});

// Error Handler (always last)
app.use(errorHandler);

module.exports = app;