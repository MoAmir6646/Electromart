export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validatePhone = (phone) => {
  const re = /^\+?[\d\s-]{10,}$/;
  return re.test(phone);
};

export const validateRequired = (value) => {
  return value !== undefined && value !== null && value.toString().trim() !== '';
};

export const validateForm = (fields) => {
  const errors = {};
  for (const [key, { value, rules }] of Object.entries(fields)) {
    for (const rule of rules) {
      if (rule === 'required' && !validateRequired(value)) {
        errors[key] = 'This field is required';
        break;
      }
      if (rule === 'email' && !validateEmail(value)) {
        errors[key] = 'Invalid email address';
        break;
      }
      if (rule === 'password' && !validatePassword(value)) {
        errors[key] = 'Password must be at least 6 characters';
        break;
      }
      if (rule === 'phone' && !validatePhone(value)) {
        errors[key] = 'Invalid phone number';
        break;
      }
      if (typeof rule === 'object' && rule.minLength && value.length < rule.minLength) {
        errors[key] = `Must be at least ${rule.minLength} characters`;
        break;
      }
    }
  }
  return errors;
};