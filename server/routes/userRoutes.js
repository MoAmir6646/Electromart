const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const upload = require('../middleware/upload');
const {
  getUserProfile,
  updateUserProfile,
  getAllUsers,
  getUserById,
  deleteUser,
  updateUserRole,
  addAddress,
  updateAddress,
  deleteAddress,
} = require('../controllers/userController');

// User profile routes (authenticated)
router.get('/profile', auth, getUserProfile);
router.put('/profile', auth, upload.single('avatar'), updateUserProfile);

// Address routes (authenticated)
router.post('/addresses', auth, addAddress);
router.put('/addresses/:id', auth, updateAddress);
router.delete('/addresses/:id', auth, deleteAddress);

// Admin user management routes
router.get('/', auth, admin, getAllUsers);
router.get('/:id', auth, admin, getUserById);
router.put('/:id/role', auth, admin, updateUserRole);
router.delete('/:id', auth, admin, deleteUser);

module.exports = router;