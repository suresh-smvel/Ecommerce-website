import { Link, useNavigate } from "react-router-dom";

function Navbar({ cart }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">E-Commerce</span>

      <div>
        <Link to="/" className="btn btn-outline-light mx-1">
          Home
        </Link>

        <Link to="/products" className="btn btn-outline-light mx-1">
          Products
        </Link>

        <Link to="/cart" className="btn btn-warning mx-1">
          Cart ({cart.length})
        </Link>

        <button onClick={handleLogout} className="btn btn-danger mx-1">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;