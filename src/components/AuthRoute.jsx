import { getCurrentUser } from '../auth';
import { Navigate } from 'react-router-dom';

const AuthRoute = ({ role, children }) => {
  const user = getCurrentUser();
  
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  
  return children;
};

export default AuthRoute;