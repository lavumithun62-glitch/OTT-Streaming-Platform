import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const [menuOpen, setMenuOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("apiKey");
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-black shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="text-red-600 text-3xl font-extrabold tracking-wide"
        >
          OTTFLIX
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-white">

          <Link to="/" className="hover:text-red-500">
            Home
          </Link>

          {token && (
            <>
              <Link to="/movies" className="hover:text-red-500">
                Movies
              </Link>

              <Link to="/dashboard" className="hover:text-red-500">
                Dashboard
              </Link>

              <Link to="/favorites" className="hover:text-red-500">
                Favorites
              </Link>

              <Link to="/continue" className="hover:text-red-500">
                Continue
              </Link>

              <Link to="/subscription" className="hover:text-red-500">
                Subscription
              </Link>

              <Link to="/apikeys" className="hover:text-red-500">
                API Keys
              </Link>

              <Link to="/admin" className="hover:text-red-500">
                Admin
              </Link>

              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          )}

          {!token && (
            <>
              <Link to="/login" className="hover:text-red-500">
                Login
              </Link>

              <Link to="/register" className="hover:text-red-500">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-900 text-white flex flex-col gap-4 p-4">

          <Link to="/">Home</Link>

          {token && (
            <>
              <Link to="/movies">Movies</Link>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/favorites">Favorites</Link>
              <Link to="/history">History</Link>
              <Link to="/continue">Continue</Link>
              <Link to="/subscription">Subscription</Link>
              <Link to="/apikeys">API Keys</Link>
              <Link to="/admin">Admin</Link>

              <button
                onClick={logout}
                className="bg-red-600 rounded p-2"
              >
                Logout
              </button>
            </>
          )}

          {!token && (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;