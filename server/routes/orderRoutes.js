const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const {
  createOrder,
  getOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
} = require('../controllers/orderController');

router.post('/', auth, createOrder);
router.get('/', auth, getOrders);
router.get('/admin', auth, admin, getAllOrders);
router.get('/:id', auth, getOrderById);
router.put('/:id/status', auth, admin, updateOrderStatus);

module.exports = router;