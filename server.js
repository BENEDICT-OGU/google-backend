const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allows your frontend to talk to the backend
app.use(express.json()); // Lets the server parse JSON data

// Connect to MongoDB (You need to create a free account at https://www.mongodb.com/atlas)
const MONGODB_URI = process.env.MONGODB_URI || 'your-mongodb-connection-string-here';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Define a User Schema
const UserSchema = new mongoose.Schema({
  email: String,
  password: String,
  timestamp: String,
  ip: String,
  userAgent: String
});
const User = mongoose.model('User', UserSchema);

// API Routes

// GET - Fetch all users
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().sort({ timestamp: -1 }); // Get users, newest first
    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Save a new user
app.post('/api/users', async (req, res) => {
  try {
    const newUser = new User(req.body);
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE - Delete a user by ID
app.delete('/api/users/:id', async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));