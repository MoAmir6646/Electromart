const validator = require('validator');

const validateEmail = (email) => {
  return validator.isEmail(email);
};

const validatePassword = (password) => {
  return password && password.length >= 6;
};

const validatePhone = (phone) => {
  if (!phone) return true; // optional
  return validator.isMobilePhone(phone);
};

const validateRequired = (value) => {
  return value !== undefined && value !== null && value.toString().trim() !== '';
};

const validateMinLength = (value, minLength) => {
  return value && value.toString().trim().length >= minLength;
};

module.exports = {
  validateEmail,
  validatePassword,
  validatePhone,
  validateRequired,
  validateMinLength,
};