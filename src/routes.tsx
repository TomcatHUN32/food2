import Login from './pages/Login';
import Register from './pages/Register';
import OnlineOrdering from './pages/OnlineOrdering';
import OrderTracking from './pages/OrderTracking';
import MyOrders from './pages/MyOrders';
import AdminDashboard from './pages/AdminDashboard';
import CourierApp from './pages/CourierApp';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import type { ReactNode } from 'react';

export interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
  public?: boolean;
}

import { Navigate } from 'react-router-dom';

export const routes: RouteConfig[] = [
  { name: 'Login', path: '/login', element: <Login />, public: true },
  { name: 'Register', path: '/register', element: <Register />, public: true },
  { name: 'Főoldal', path: '/', element: <Navigate to="/menu" replace />, public: true },
  { name: 'Online Rendelés', path: '/menu', element: <OnlineOrdering />, public: true },
  { name: 'My Orders', path: '/orders', element: <MyOrders /> },
  { name: 'Order Tracking', path: '/track/:orderId', element: <OrderTracking />, public: true },
  { name: 'Admin Dashboard', path: '/admin', element: <AdminDashboard /> },
  { name: 'Courier App', path: '/courier', element: <CourierApp /> },
  { name: 'Profile', path: '/profile', element: <Profile /> },
  { name: 'Not Found', path: '*', element: <NotFound />, public: true },
];
