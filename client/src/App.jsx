import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { CurrencyProvider } from './context/CurrencyContext';

// Shared Layouts & Route Guard
import MainLayout from './components/layout/MainLayout';
import DashboardLayout from './components/layout/DashboardLayout';
import ProtectedRoute from './components/common/ProtectedRoute';

// Public Storefront Pages
import Home from './pages/home/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import ArtisanProfile from './pages/ArtisanProfile';
import ArtisansDirectory from './pages/ArtisansDirectory';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import CraftMapPage from './pages/CraftMapPage';
import CertificatePage from './pages/CertificatePage';

// Artisan Studio Pages
import ArtisanDashboard from './pages/artisan/Dashboard';
import AddProduct from './pages/artisan/AddProduct';
import MyProducts from './pages/artisan/MyProducts';
import ArtisanOrders from './pages/artisan/Orders';

// Platform Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageArtisans from './pages/admin/ManageArtisans';
import ManageProducts from './pages/admin/ManageProducts';
import ManageOrders from './pages/admin/ManageOrders';
import ManageUsers from './pages/admin/ManageUsers';
import ManageCraftMap from './pages/admin/ManageCraftMap';

/**
 * 404 Not Found View
 */
function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <span className="text-4xl font-serif font-black text-green mb-2">404</span>
      <h1 className="text-2xl font-serif font-bold text-brandText mb-2">
        Artisan Heritage Page Not Found
      </h1>
      <p className="text-xs text-brandText-muted mb-6 max-w-sm">
        The handcrafted piece, workshop, or page you are seeking could not be located.
      </p>
      <Link
        to="/"
        className="text-xs font-bold bg-terracotta hover:bg-terracotta-hover text-white px-5 py-2.5 rounded-full transition"
      >
        Return to Storefront
      </Link>
    </div>
  );
}

/**
 * Root Application Component
 * Wraps providers and defines all storefront, artisan, and admin routes centrally.
 */
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CurrencyProvider>
          <CartProvider>
            <Routes>
              {/* Public Storefront Layout */}
              <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/artisans" element={<ArtisansDirectory />} />
                <Route path="/artisan/:id" element={<ArtisanProfile />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/contact" element={<ContactUs />} />
                <Route path="/craft-map" element={<CraftMapPage />} />
                <Route path="/certificate/:id" element={<CertificatePage />} />

                {/* Protected Checkout Route */}
                <Route element={<ProtectedRoute allowedRoles={['customer', 'artisan', 'admin']} />}>
                  <Route path="/checkout" element={<Checkout />} />
                </Route>

                {/* Catch-all 404 */}
                <Route path="*" element={<NotFound />} />
              </Route>

              {/* Artisan Studio Protected Routes */}
              <Route element={<ProtectedRoute allowedRoles={['artisan']} />}>
                <Route element={<DashboardLayout role="artisan" />}>
                  <Route path="/artisan/dashboard" element={<ArtisanDashboard />} />
                  <Route path="/artisan/add-product" element={<AddProduct />} />
                  <Route path="/artisan/edit-product/:id" element={<AddProduct />} />
                  <Route path="/artisan/my-products" element={<MyProducts />} />
                  <Route path="/artisan/orders" element={<ArtisanOrders />} />
                </Route>
              </Route>

              {/* Dedicated Admin Login Portal (/admin) */}
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin/login" element={<AdminLogin />} />

              {/* Admin Panel Protected Routes */}
              <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                <Route element={<DashboardLayout role="admin" />}>
                  <Route path="/admin/dashboard" element={<AdminDashboard />} />
                  <Route path="/admin/manage-artisans" element={<ManageArtisans />} />
                  <Route path="/admin/manage-products" element={<ManageProducts />} />
                  <Route path="/admin/manage-orders" element={<ManageOrders />} />
                  <Route path="/admin/manage-users" element={<ManageUsers />} />
                  <Route path="/admin/manage-craft-map" element={<ManageCraftMap />} />
                </Route>
              </Route>
            </Routes>
            <ToastContainer
              position="top-right"
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop
              closeOnClick
              pauseOnHover
            />
          </CartProvider>
        </CurrencyProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
