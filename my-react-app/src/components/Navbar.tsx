// Trường-code, Quyen-code
import { Link, NavLink, useNavigate } from 'react-router-dom'; // Quyen-code
import { useAuth } from '../context/AuthContext';
export default function Navbar() {
  const { user, isAdmin, logout, shop } = useAuth(); // Quyen-code
  const navigate = useNavigate();
  const hasChannel = shop && (shop.status === 'approved' || shop.status === 'suspended'); // Quyen-code
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">BanHang</Link>
      
      <div className="nav-links">
        {/* Quyen-code: bắt đầu */}
        {user && !isAdmin && (
          <NavLink to={hasChannel ? '/seller' : '/seller/register'}>
            {hasChannel ? 'Kênh người bán' : shop ? 'Đơn mở shop' : 'Bán hàng'}
          </NavLink>
        )}
        {/* Quyen-code: kết thúc */}
        
        {user ? (
          <>
            {isAdmin && <Link to="/admin/users">Quản lý người dùng</Link>}
            <Link to="/profile">{user.name}</Link>
            <button className="btn-ghost" onClick={handleLogout}>Đăng xuất</button>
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