import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import PrivateRoutes from "./PrivateRoutes.jsx";
import PublicRoutes from "./PublicRoutes.jsx";
import AdminRoutes from "./AdminRoutes.jsx";
import Loader from "../components/Loader.jsx";


const Home = lazy(() => import("../pages/Home/Home.jsx"));
const Product= lazy(() => import("../pages/Product/Product.jsx"));
const ProductDetail= lazy(() => import("../pages/ProductDetail/ProductDetail.jsx"));
const Profile = lazy(() => import("../pages/Profile/Profile.jsx"));
const Login = lazy(() => import("../pages/Login/Login.jsx"));
const GetCart = lazy(() => import("../pages/GetCart/GetCart.jsx"));
const Register = lazy(() => import("../pages/Register/Register.jsx"));
const Dashboard = lazy(() => import("../pages/Dashboard/Dashboard.jsx"));
const Checkout = lazy(() => import("../pages/Checkout/Checkout.jsx"));
const NotFound = lazy(() => import("../pages/NotFound/NotFound.jsx"));


const AppRoutes = () => {
  return (
    <div>
      <Suspense fallback={<Loader />}>
        <Routes>
          {/*----------------------ADMIN ROUTES--------------*/}
          <Route element={<AdminRoutes />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>

          <Route element={<PublicRoutes />}>
            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/register" element={<Register />} />
          </Route>

          {/* Public pages */}
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/product/:id" element={<ProductDetail />} />
           <Route path="/user/profile" element={<Profile />} />

          {/* Private pages */}
          <Route element={<PrivateRoutes />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/cart/getCart" element={<GetCart />} />
            <Route path="/order/checkout" element={<Checkout />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
};

export default AppRoutes;
