const path = require('path');
function workingHoursOnly(req, res, next) {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) return next();
  res.status(503).sendFile(path.join(__dirname, '..', 'views', 'closed.html'));
}
module.exports = { workingHoursOnly };