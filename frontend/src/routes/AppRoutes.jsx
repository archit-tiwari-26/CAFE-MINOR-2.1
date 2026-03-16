import { Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./ProtectedRoute";
import { ROLES } from "../utils/constants";

import Login from "../pages/auth/Login";
import AdminLayout from "../layouts/AdminLayout";
import StudentLayout from "../layouts/StudentLayout";

import AdminDashboard from "../pages/admin/Dashboard";
import MenuManagement from "../pages/admin/MenuManagement";
import AdminOrders from "../pages/admin/Orders";
import DiscountSettings from "../pages/admin/DiscountSettings";
import CongestionSettings from "../pages/admin/CongestionSettings";
import Predictions from "../pages/admin/Predictions";

import StudentMenu from "../pages/student/Menu";
import MyToken from "../pages/student/MyToken";
import OrderHistory from "../pages/student/OrderHistory";

import NotFound from "../pages/NotFound";

export function AppRoutes() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole={ROLES.ADMIN}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />

        <Route path="menu" element={<MenuManagement />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="discounts" element={<DiscountSettings />} />
        <Route path="congestion" element={<CongestionSettings />} />
        <Route path="predictions" element={<Predictions />} />
      </Route>

      {/* Student Routes */}
      <Route
        path="/student"
        element={
          <ProtectedRoute requiredRole={ROLES.STUDENT}>
            <StudentLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<StudentMenu />} />
        <Route path="token" element={<MyToken />} />
        <Route path="history" element={<OrderHistory />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}