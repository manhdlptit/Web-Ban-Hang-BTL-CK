// Trường-code, Mạnh-code, Quyen-code
import { Link, NavLink, useNavigate } from "react-router-dom"; // Quyen-code
import { useAuth } from "../context/AuthContext";
import { selectCount, useCart } from "../store/cartStore"; // Mạnh-code

export default function Navbar() {
  const { user, isAdmin, logout, shop } = useAuth(); // Quyen-code
  const navigate = useNavigate();

  const count = useCart(selectCount); // Mạnh-code
  const hasChannel =
    shop && (shop.status === "approved" || shop.status === "suspended"); // Quyen-code
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        BanHang
      </Link>

      <div className="nav-links">
        {/* Quyen-code: bắt đầu */}
        {user && !isAdmin && (
          <NavLink to={hasChannel ? "/seller" : "/seller/register"}>
            {hasChannel ? "Kênh người bán" : shop ? "Đơn mở shop" : "Bán hàng"}
          </NavLink>
        )}
        {/* Quyen-code: kết thúc */}

        {/* Mạnh-code: bắt đầu */}
        {user && <NavLink to="/orders">Đơn mua</NavLink>}
        <NavLink to="/cart" className="cart-link">
          🛒{count > 0 && <span className="cart-badge">{count}</span>}
        </NavLink>
        {/* Mạnh-code: kết thúc */}

        {user ? (
          <>
            {isAdmin && <Link to="/admin/users">Quản lý người dùng</Link>}
            <Link to="/profile">{user.name}</Link>
            <button className="btn-ghost" onClick={handleLogout}>
              Đăng xuất
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Đăng nhập</Link>
            <Link to="/register">Đăng ký</Link>
          </>
        )}
      </div>
    </nav>
  );
}
