require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');

const cookieParser = require('cookie-parser');

const app = express();

// Connect Database
connectDB();

// Init Middleware
app.use(express.json({ extended: false }));
app.use(cookieParser());
app.use(cors());

// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/cities', require('./routes/cities'));
app.use('/api/subareas', require('./routes/subAreas'));
app.use('/api/vehicle-categories', require('./routes/vehicleCategories'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/requests', require('./routes/requests'));
app.use('/api/terms-and-conditions', require('./routes/termsAndConditions'));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
