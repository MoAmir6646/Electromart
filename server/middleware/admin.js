const admin = (req, res, next) => {
  // auth middleware must already set req.user
  if (req.user && req.user.role === 'admin') {
    return next();
  }

  return res.status(403).json({
    message: 'Access denied. Admin privileges required.'
  });
};

module.exports = admin;