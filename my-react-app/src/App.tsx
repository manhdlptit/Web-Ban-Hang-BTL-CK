// Trường-code, Mạnh-code, Quyen-code
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminUsersPage from "./pages/AdminUsersPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import RegisterPage from "./pages/RegisterPage";
import ShopLayout from "./components/ShopLayout"; // Mạnh-code
import SellerRoute from "./components/SellerRoute"; // Quyen-code
import ShopRegister from "./pages/seller/ShopRegister"; // Quyen-code
import SellerProducts from "./pages/seller/SellerProducts"; // Quyen-code
import AdminShops from "./pages/admin/AdminShops"; // Quyen-code
import AdminProducts from "./pages/admin/AdminProducts"; // Quyen-code

function HomePage() {
  return (
    <div className="page">
      <h2>Trang chủ</h2>
    </div>
  ); // các bạn khác thay bằng trang sản phẩm
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        <Route element={<ProtectedRoute roles={["admin"]} />}>
          <Route path="/admin/users" element={<AdminUsersPage />} />
        </Route>
        <Route element={<ShopLayout />}> {/* Mạnh-code */}
          <Route path="/seller/register" element={<ShopRegister />} /> {/* Quyen-code */}

          <Route element={<SellerRoute />}>
            <Route path="/seller/products" element={<SellerProducts />} /> {/* Quyen-code */}
          </Route>

          <Route element={<ProtectedRoute roles={["admin"]} />}>
            <Route path="/admin/shops" element={<AdminShops />} /> {/* Quyen-code */}
            <Route path="/admin/products" element={<AdminProducts />} /> {/* Quyen-code */}
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
