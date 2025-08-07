const express = require('express');
const cors = require('cors');
const path = require('path');

// Create an Express app to serve both the API and the static frontend.
const app = express();

// Enable CORS for API requests. This allows the frontend served from the same
// origin (or Telegram mini‑app environment) to fetch data without issues.
app.use(cors());
app.use(express.json());

// Load dish data from the JSON file. In a real application you would
// use a database, but for this template a simple JSON file is sufficient.
const dishes = require('./db.json');

// Serve the menu via a simple API. This route returns all dishes. You can
// extend this API with filtering, categories and admin operations as needed.
app.get('/api/menu', (_req, res) => {
  res.json(dishes);
});

// Serve a favicon. Some browsers automatically request `/favicon.ico` which
// would otherwise return a 404. We respond with our placeholder image as
// the favicon to avoid needless errors in the console. If you add your own
// favicon file (e.g. `public/favicon.ico`), you can remove this route.
app.get('/favicon.ico', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'images', 'placeholder.png'));
});

// Serve static files from the "public" directory. This allows the client
// HTML, CSS and JavaScript to be served without a build step like Vite.
app.use(express.static(path.join(__dirname, '..', 'public')));

// Fallback route: if no API or static file matched, return the main HTML
// file. This supports client‑side routing if you later expand the app.
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// Start the server. Default to port 3001 if no environment variable is set.
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});