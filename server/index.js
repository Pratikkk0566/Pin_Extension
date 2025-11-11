const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware - Allow all origins including Chrome extensions
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));
app.use(bodyParser.json());
app.use(express.static('public'));

// Data storage (simple JSON file - you can upgrade to a database later)
const DATA_FILE = path.join(__dirname, 'pins.json');

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

// Get all pins
app.get('/api/pins', (req, res) => {
  try {
    const pins = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    res.json(pins);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read pins' });
  }
});

// Save a new pin
app.post('/api/pins', (req, res) => {
  try {
    console.log('Received pin request:', req.body);
    
    const newPin = {
      id: Date.now().toString(),
      ...req.body
    };
    
    const pins = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    pins.unshift(newPin); // Add to beginning
    
    fs.writeFileSync(DATA_FILE, JSON.stringify(pins, null, 2));
    
    console.log('✓ New pin saved:', newPin.title);
    res.json({ success: true, pin: newPin });
  } catch (error) {
    console.error('✗ Error saving pin:', error);
    res.status(500).json({ error: 'Failed to save pin' });
  }
});

// Delete a pin
app.delete('/api/pins/:id', (req, res) => {
  try {
    const pins = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    const filteredPins = pins.filter(pin => pin.id !== req.params.id);
    
    fs.writeFileSync(DATA_FILE, JSON.stringify(filteredPins, null, 2));
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete pin' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log('Your Pinterest organizer is ready!');
});
