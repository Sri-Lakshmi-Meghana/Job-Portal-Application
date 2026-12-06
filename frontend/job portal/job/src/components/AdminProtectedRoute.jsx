
import { Navigate } from 'react-router-dom';

function AdminProtectedRoute({ children }) {
  const isAdminLoggedIn =
    sessionStorage.getItem('adminLoggedIn') === 'true';

  const isUserLoggedIn =
    sessionStorage.getItem('isLoggedIn') === 'true';

  if (!isAdminLoggedIn || isUserLoggedIn) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
}

export default AdminProtectedRoute;
