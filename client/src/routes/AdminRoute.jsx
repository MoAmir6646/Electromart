import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth/useAuth';
import { USER_ROLES } from '../utils/constants';
import Spinner from '../components/common/Spinner/Spinner';
const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  console.log("AdminRoute User:", user);
  console.log("Admin Role:", USER_ROLES.ADMIN);

  if (loading) return <Spinner size="lg" className="py-16" />;
  if (!user) return <Navigate to="/login" replace />;

  if (user.role !== USER_ROLES.ADMIN) {
    console.warn("Role mismatch:", user.role, USER_ROLES.ADMIN);
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;