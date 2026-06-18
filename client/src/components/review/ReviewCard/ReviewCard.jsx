import RatingStars from '../../common/RatingStars/RatingStars';
import { formatCurrency } from '../../../utils/formatCurrency';
import { FiUser } from 'react-icons/fi';

const ReviewCard = ({ review }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
          <FiUser className="text-primary-600 dark:text-primary-400" />
        </div>
        <div>
          <p className="font-semibold text-gray-900 dark:text-white text-sm">{review.user?.name || 'Anonymous'}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(review.createdAt).toLocaleDateString()}</p>
        </div>
        <RatingStars rating={review.rating} size="sm" />
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-sm">{review.comment}</p>
    </div>
  );
};

export default ReviewCard;