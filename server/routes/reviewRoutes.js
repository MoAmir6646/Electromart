const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getReviews,
  addReview,
  updateReview,
  deleteReview,
} = require('../controllers/reviewController');

router.get('/:productId', getReviews);
router.post('/:productId', auth, addReview);
router.put('/:reviewId', auth, updateReview);
router.delete('/:reviewId', auth, deleteReview);

module.exports = router;