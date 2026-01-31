
// import { Routes, Route, Navigate } from "react-router-dom";
// import { useEffect, useState } from "react";
// import { adminExistsAPI } from "../api/auth.api";
// import useAuthStore from "../store/authStore";

// import Login from "../auth/Login";
// import AdminSetup from "../auth/AdminSetup";

// import DashboardLayout from "../layouts/DashboardLayout";
// import AdminDashboard from "../pages/AdminDashboard/AdminDashboard";
// import PromptsLayout from "../pages/Prompts/PromptsLayout";
// import CategoriesPage from "../pages/Categories/CategoriesPage";
// // import UsersPage from "../pages/Users/UsersPage"; // later
// import UsersPage from "../pages/Users/UsersPage";

// const Router = () => {
//   const [loading, setLoading] = useState(true);
//   const [adminExists, setAdminExists] = useState(false);

//   const { isAuthenticated, user } = useAuthStore();

//   useEffect(() => {
//     const checkAdmin = async () => {
//       try {
//         const res = await adminExistsAPI();
//         setAdminExists(res.data.exists);
//       } catch {
//         console.error("Admin check failed");
//       } finally {
//         setLoading(false);
//       }
//     };

//     checkAdmin();
//   }, []);

//   if (loading) return <div>Loading...</div>;

//   return (
//     <Routes>

//       {/* FIRST ADMIN SETUP */}
//       <Route
//         path="/"
//         element={
//           adminExists ? <Navigate to="/login" /> : <AdminSetup />
//         }
//       />

//       {/* LOGIN */}
//       <Route
//         path="/login"
//         element={
//           isAuthenticated ? <Navigate to="/dashboard" /> : <Login />
//         }
//       />

//       {/* 🔒 PROTECTED APP AREA */}
//       <Route element={ isAuthenticated ? <DashboardLayout /> : <Navigate to="/login" />   } >





//         {/* Admin dashboard home */}
//         <Route
//           path="/dashboard"
//           element={
//             user?.role === "admin"
//               ? <AdminDashboard />
//               : <Navigate to="/prompts" />
//           }
//         />

//         {/* Shared pages */}
        
//         <Route path="/categories" element={<CategoriesPage />} />
//         <Route path="/users" element={<UsersPage />} />

//         {/* <Route path="/users" element={<UsersPage />} /> */}
//       </Route>

//   {/* PROMPTS WORKSPACE (FULL PAGE — NO DASHBOARD WRAP) */}
//   <Route
//     path="/prompts"
//     element={
//       isAuthenticated ? <PromptsLayout /> : <Navigate to="/login" />
//     }
//   />

//       {/* FALLBACK */}
//       <Route path="*" element={<Navigate to="/" />} />


//     </Routes>
//   );
// };

// export default Router;





import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { adminExistsAPI } from "../api/auth.api";
import useAuthStore from "../store/authStore";

import Login from "../auth/Login";
import AdminSetup from "../auth/AdminSetup";

import DashboardLayout from "../layouts/DashboardLayout";
import AdminDashboard from "../pages/AdminDashboard/AdminDashboard";
import PromptsLayout from "../pages/Prompts/PromptsLayout";
import CategoriesPage from "../pages/Categories/CategoriesPage";
// import UsersPage from "../pages/Users/UsersPage"; // later
import UsersPage from "../pages/Users/UsersPage";
import ProtectedRoute from "../components/ProtectedRoute";

const Router = () => {
  const [loading, setLoading] = useState(true);
  const [adminExists, setAdminExists] = useState(false);

  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const res = await adminExistsAPI();
        setAdminExists(res.data.exists);
      } catch {
        console.error("Admin check failed");
      } finally {
        setLoading(false);
      }
    };

    checkAdmin();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <Routes>

  <Route
    path="/"
    element={
      adminExists ? <Navigate to="/login" /> : <AdminSetup />
    }
  />

  <Route
    path="/login"
    element={
      isAuthenticated ? <Navigate to="/dashboard" /> : <Login />
    }
  />

  {/* ADMIN ONLY */}
  <Route
    element={
      <ProtectedRoute adminOnly>
        <DashboardLayout />
      </ProtectedRoute>
    }
  >
    <Route path="/dashboard" element={<AdminDashboard />} />
    <Route path="/users" element={<UsersPage />} />
    <Route path="/categories" element={<CategoriesPage />} />
  </Route>

  {/* ADMIN + EDITOR */}
  <Route
    path="/prompts"
    element={
      <ProtectedRoute>
        <PromptsLayout />
      </ProtectedRoute>
    }
  />

  <Route path="*" element={<Navigate to="/" />} />

</Routes>

  );
};

export default Router;
