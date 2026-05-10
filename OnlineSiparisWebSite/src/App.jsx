import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

// Components
import ProtectedRoute from './components/ProtectedRoute';
import WhatsAppButton from './components/WhatsAppButton';

// Public Pages
import Home from './pages/public/Home';
import Login from './pages/public/Login';
import Register from './pages/public/Register';

// User / Customer Pages
import Checkout from './pages/user/Checkout';
import MyOrders from './pages/user/MyOrders';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import ProductManage from './pages/admin/ProductManage';
import CategoryManage from './pages/admin/CategoryManage';
import OrderManage from './pages/admin/OrderManage';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                borderRadius: '10px',
                background: '#000',
                color: '#fff',
              },
            }}
          />
          <Routes>
            {/* Ortak / Müşteri Rotaları */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Normal Üye (Giriş Yapmış) Rotaları */}
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-orders"
              element={
                <ProtectedRoute>
                  <MyOrders />
                </ProtectedRoute>
              }
            />

            {/* Admin (Korumalı) Rotalar */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              {/* /admin/ rotasına çıkınca Dashboard gelsin (index route) */}
              <Route index element={<Dashboard />} />
              <Route path="categories" element={<CategoryManage />} />
              <Route path="products" element={<ProductManage />} />
              <Route path="orders" element={<OrderManage />} />
            </Route>

            {/* 404 Sayfası (Kapsam dışı linkler için) */}
            <Route path="*" element={<h1 className="text-center mt-20 text-2xl font-bold">404 - Sayfa Bulunamadı</h1>} />
          </Routes>
          <WhatsAppButton />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
