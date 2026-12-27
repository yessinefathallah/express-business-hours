const path = require('node:path');

function isOpen(now) {
  const day = now.getDay();
  const hour = now.getHours();
  return day >= 1 && day <= 5 && hour >= 9 && hour < 17;
}

function workingHoursOnly(clock) {
  return (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    if (isOpen(clock())) return next();
    res.status(503).sendFile(path.join(__dirname, '..', 'views', 'closed.html'));
  };
}

module.exports = { workingHoursOnly, isOpen };
