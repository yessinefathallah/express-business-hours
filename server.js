const express = require('express');
const path = require('node:path');
const { workingHoursOnly } = require('./middleware/hours');

function createApp(clock = () => new Date()) {
  const app = express();
  app.use('/Public', express.static(path.join(__dirname, 'Public')));

  const hours = workingHoursOnly(clock);
  const page = name => (req, res) => res.sendFile(path.join(__dirname, 'views', name));
  app.get('/', hours, page('home.html'));
  app.get('/services', hours, page('services.html'));
  app.get('/contact', hours, page('contact.html'));
  return app;
}

if (require.main === module) {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  createApp().listen(3000, () => console.log('http://localhost:3000 — server time zone: ' + zone));
}

module.exports = createApp;
