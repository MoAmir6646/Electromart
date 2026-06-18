import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth/useAuth';
import Spinner from '../components/common/Spinner/Spinner';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <Spinner size="lg" className="py-16" />;
  if (!user) return <Navigate to="/login" replace />;

  return children;
};

export default ProtectedRoute;