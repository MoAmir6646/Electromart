const jwt = require('jsonwebtoken');
const config = require('../config/config');
const User = require('../models/User');
const { AppError } = require('../middleware/errorHandler');
const { validateEmail, validatePassword, validateRequired } = require('../utils/validators');

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, config.jwtSecret, { expiresIn: config.jwtExpire });
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!validateRequired(email) || !validateRequired(password)) {
      return next(new AppError('Email and password are required', 400));
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return next(new AppError('Invalid email or password', 401));
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return next(new AppError('Invalid email or password', 401));
    }

    const token = generateToken(user._id);
    const userData = await User.findById(user._id);

    res.json({ token, user: userData });
  } catch (error) {
    next(error);
  }
};

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!validateRequired(name) || !validateRequired(email) || !validateRequired(password)) {
      return next(new AppError('Name, email, and password are required', 400));
    }

    if (!validateEmail(email)) {
      return next(new AppError('Please provide a valid email', 400));
    }

    if (!validatePassword(password)) {
      return next(new AppError('Password must be at least 6 characters', 400));
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return next(new AppError('Email already registered', 400));
    }

    const user = await User.create({ name, email, password });
    const token = generateToken(user._id);

    res.status(201).json({ token, user });
  } catch (error) {
    next(error);
  }
};

exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return next(new AppError('User not found', 404));
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { name, email, phone, avatar } = req.body;

    if (email && !validateEmail(email)) {
      return next(new AppError('Please provide a valid email', 400));
    }

    if (email) {
      const existingUser = await User.findOne({ email, _id: { $ne: req.user._id } });
      if (existingUser) {
        return next(new AppError('Email already in use', 400));
      }
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (phone) updateData.phone = phone;
    if (avatar) updateData.avatar = avatar;

    const user = await User.findByIdAndUpdate(req.user._id, updateData, {
      new: true,
      runValidators: true,
    });

    res.json(user);
  } catch (error) {
    next(error);
  }
};

exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!validateRequired(currentPassword) || !validateRequired(newPassword)) {
      return next(new AppError('Current password and new password are required', 400));
    }

    if (!validatePassword(newPassword)) {
      return next(new AppError('New password must be at least 6 characters', 400));
    }

    const user = await User.findById(req.user._id).select('+password');
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return next(new AppError('Current password is incorrect', 401));
    }

    user.password = newPassword;
    await user.save();

    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    next(error);
  }
};