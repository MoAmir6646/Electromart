import ReviewCard from '../ReviewCard/ReviewCard';
import Spinner from '../../common/Spinner/Spinner';
import { useState, useEffect } from 'react';
import * as reviewService from '../../../services/reviewService';

const ReviewList = ({ productId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await reviewService.getReviews(productId);
        setReviews(res.data);
      } catch { /* ignore */ }
      finally { setLoading(false); }
    };
    fetchReviews();
  }, [productId]);

  if (loading) return <Spinner />;

  if (!reviews.length) {
    return <p className="text-gray-500 dark:text-gray-400 text-sm py-4">No reviews yet. Be the first to review!</p>;
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <ReviewCard key={review._id} review={review} />
      ))}
    </div>
  );
};

export default ReviewList;