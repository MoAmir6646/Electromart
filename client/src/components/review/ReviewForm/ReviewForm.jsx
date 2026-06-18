import { useState } from 'react';
import RatingStars from '../../common/RatingStars/RatingStars';
import Button from '../../common/Button/Button';
import Input from '../../common/Input/Input';
import { useAuth } from '../../../hooks/useAuth/useAuth';
import * as reviewService from '../../../services/reviewService';

const ReviewForm = ({ productId, onReviewAdded }) => {
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) return;
    setLoading(true);
    try {
      const res = await reviewService.addReview(productId, { rating, comment });
      onReviewAdded?.(res.data);
      setRating(0);
      setComment('');
    } catch { /* handled by interceptor */ }
    finally { setLoading(false); }
  };

  if (!user) return <p className="text-gray-500 dark:text-gray-400 text-sm">Please login to leave a review.</p>;

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Write a Review</h3>
      <div className="mb-3">
        <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">Your Rating</label>
        <RatingStars rating={rating} interactive onChange={setRating} size="lg" />
      </div>
      <Input
        name="comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share your experience with this product..."
        className="mb-3"
      />
      <Button type="submit" loading={loading} disabled={rating === 0}>Submit Review</Button>
    </form>
  );
};

export default ReviewForm;