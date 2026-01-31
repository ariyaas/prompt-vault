// import { Navigate } from "react-router-dom";
// import useAuthStore from "../store/authStore";

// const ProtectedRoute = ({ children }) => {
//   const isAuthenticated = useAuthStore(
//     (state) => state.isAuthenticated
//   );

//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// };

// export default ProtectedRoute;



import { Navigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, user } = useAuthStore();

  // not logged in
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // logged in but not admin
  if (adminOnly && user?.role !== "admin") {
    return <Navigate to="/prompts" replace />;
  }

  return children;
};

export default ProtectedRoute;
