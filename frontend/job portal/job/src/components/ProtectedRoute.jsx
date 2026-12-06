
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const isLoggedIn =
    sessionStorage.getItem('isLoggedIn') === 'true';

  const isAdminLoggedIn =
    sessionStorage.getItem('adminLoggedIn') === 'true';

  if (!isLoggedIn || isAdminLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
