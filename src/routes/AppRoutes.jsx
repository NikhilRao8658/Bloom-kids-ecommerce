import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import PageLoader from '../components/common/PageLoader'

const Home = lazy(() => import('../pages/Home'))
const Shop = lazy(() => import('../pages/Shop'))
const ProductDetails = lazy(() => import('../pages/ProductDetails'))
const Cart = lazy(() => import('../pages/Cart'))
const Wishlist = lazy(() => import('../pages/Wishlist'))
const Login = lazy(() => import('../pages/Login'))
const Register = lazy(() => import('../pages/Register'))
const ForgotPassword = lazy(() => import('../pages/ForgotPassword'))
const Checkout = lazy(() => import('../pages/Checkout'))
const OrderSuccess = lazy(() => import('../pages/OrderSuccess'))
const Account = lazy(() => import('../pages/Account'))
const About = lazy(() => import('../pages/About'))
const NotFound = lazy(() => import('../pages/NotFound'))

const AdminLayout = lazy(() => import('../layouts/AdminLayout'))
const Dashboard = lazy(() => import('../pages/admin/Dashboard'))
const AdminProducts = lazy(() => import('../pages/admin/Products'))
const AdminCategories = lazy(() => import('../pages/admin/Categories'))
const AdminOrders = lazy(() => import('../pages/admin/Orders'))
const AdminCustomers = lazy(() => import('../pages/admin/Customers'))
const AdminInventory = lazy(() => import('../pages/admin/Inventory'))
const AdminCoupons = lazy(() => import('../pages/admin/Coupons'))
const AdminBanners = lazy(() => import('../pages/admin/Banners'))
const AdminReviews = lazy(() => import('../pages/admin/Reviews'))
const AdminSettings = lazy(() => import('../pages/admin/Settings'))

const wrap = (el) => <Suspense fallback={<PageLoader />}>{el}</Suspense>

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={wrap(<Home />)} />
        <Route path="shop" element={wrap(<Shop />)} />
        <Route path="product/:slug" element={wrap(<ProductDetails />)} />
        <Route path="cart" element={wrap(<Cart />)} />
        <Route path="wishlist" element={wrap(<Wishlist />)} />
        <Route path="login" element={wrap(<Login />)} />
        <Route path="register" element={wrap(<Register />)} />
        <Route path="forgot-password" element={wrap(<ForgotPassword />)} />
        <Route path="checkout" element={wrap(<Checkout />)} />
        <Route path="order-success/:orderId" element={wrap(<OrderSuccess />)} />
        <Route path="account" element={wrap(<Account />)} />
        <Route path="about" element={wrap(<About />)} />
        <Route path="*" element={wrap(<NotFound />)} />
      </Route>
      <Route path="admin" element={wrap(<AdminLayout />)}>
        <Route index element={wrap(<Dashboard />)} />
        <Route path="products" element={wrap(<AdminProducts />)} />
        <Route path="categories" element={wrap(<AdminCategories />)} />
        <Route path="orders" element={wrap(<AdminOrders />)} />
        <Route path="customers" element={wrap(<AdminCustomers />)} />
        <Route path="inventory" element={wrap(<AdminInventory />)} />
        <Route path="coupons" element={wrap(<AdminCoupons />)} />
        <Route path="banners" element={wrap(<AdminBanners />)} />
        <Route path="reviews" element={wrap(<AdminReviews />)} />
        <Route path="settings" element={wrap(<AdminSettings />)} />
      </Route>
    </Routes>
  )
}
