const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth');
const admin = require('../middleware/admin'); // ✅ FIXED

const {
  getDashboardStats,
  getAdminProducts,
  getAdminCategories,
} = require('../controllers/adminController');

router.get('/dashboard', auth, admin, getDashboardStats);
router.get('/products', auth, admin, getAdminProducts);
router.get('/categories', auth, admin, getAdminCategories);

module.exports = router;