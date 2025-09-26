const express = require('express');
const app = express();
const fs = require('fs').promises;
const PORT = 3000;

// Home
app.get('/', (req, res) => {
  res.send('Welcome!');
});

// /callback 
app.get('/callback', (req, res) => {
  try {
    // Simulate api call with settimeout
    setTimeout(() => {
      res.json({ id: 1, name: 'Joseph Nahas' });
    }, 1000);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// same logic but in a Promise
function getUserData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {resolve({ id: 1, name: 'Joseph Nahas' })}, 1000);
  });
}

// /promise
app.get('/promise', (req, res) => {
  getUserData()
    .then(data => {
      res.json(data);
    })
    .catch(error => {
      res.status(500).json({ error: error.message });
    });
});

// /async
app.get('/async', async (req, res) => {
  try {
    const data = await getUserData();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// /file
app.get('/file', async (req, res) => {
  try {
    const data = await fs.readFile('data.txt', 'utf-8');
    res.json({ data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// simulate delay
function simulateDelay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// /chain
app.get('/chain', async (req, res) => {
  const messages = [];
  try {
    await simulateDelay(1000); // Login
    messages.push('Login successful');

    await simulateDelay(1000); // Fetch data
    messages.push('Data fetching successful');

    await simulateDelay(1000); // Render
    messages.push('Render successful');

    res.json({ steps: messages });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});