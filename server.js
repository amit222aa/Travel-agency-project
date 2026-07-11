const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const app = express();
const port = process.env.PORT || 3000;
const useMemoryServer = process.env.USE_MEMORY_SERVER === 'true';
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/travel-agency';

app.use(express.json());
app.use(express.static(__dirname));
mongoose.set('strictQuery', false);

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const bookingSchema = new mongoose.Schema({
  userEmail: { type: String, required: true, lowercase: true },
  destination: { type: String, required: true },
  packageName: { type: String, required: true },
  travelers: { type: Number, required: true },
  travelDate: { type: String, required: true },
  notes: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
const Booking = mongoose.model('Booking', bookingSchema);

async function connectToMongo() {
  let uri = mongoUri;

  if (useMemoryServer && !process.env.MONGODB_URI) {
    const memoryServer = await MongoMemoryServer.create();
    uri = memoryServer.getUri();
    process.env.MONGODB_URI = uri;
    console.log('Using temporary MongoDB server:', uri);
  }

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
    autoIndex: true
  });

  console.log('Connected to MongoDB');
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'Travel agency API is running' });
});

app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Please provide name, email and password.' });
  }

  try {
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const newUser = await User.create({ name, email: email.toLowerCase(), password });
    res.status(201).json({ id: newUser._id, name: newUser.name, email: newUser.email });
  } catch (error) {
    res.status(500).json({ message: 'Registration failed.' });
  }
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Please provide email and password.' });
  }

  try {
    const user = await User.findOne({ email: email.toLowerCase(), password });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    res.json({ user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    res.status(500).json({ message: 'Login failed.' });
  }
});

app.post('/api/bookings', async (req, res) => {
  const { userEmail, destination, packageName, travelers, travelDate, notes } = req.body;

  if (!userEmail || !destination || !packageName || !travelers || !travelDate) {
    return res.status(400).json({ message: 'Please provide all booking details.' });
  }

  try {
    const booking = await Booking.create({
      userEmail: userEmail.toLowerCase(),
      destination,
      packageName,
      travelers: Number(travelers),
      travelDate,
      notes: notes || ''
    });

    res.status(201).json({ id: booking._id });
  } catch (error) {
    res.status(500).json({ message: 'Booking failed.' });
  }
});

app.get('/api/bookings/:email', async (req, res) => {
  try {
    const bookings = await Booking.find({ userEmail: req.params.email.toLowerCase() }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Unable to load bookings.' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

connectToMongo()
  .then(() => {
    app.listen(port, () => {
      console.log(`Travel agency app listening on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  });
