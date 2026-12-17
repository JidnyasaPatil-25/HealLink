
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  HeartPulse,
  Menu,
  X,
  UserRound,
  ChevronDown,
  LayoutDashboard,
  CalendarDays,
  LogOut,
} from "lucide-react";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const updateUser = () => {
      try {
        setUser(JSON.parse(localStorage.getItem("user")) || null);
      } catch {
        setUser(null);
      }
    };

    window.addEventListener("authChanged", updateUser);
    window.addEventListener("storage", updateUser);

    return () => {
      window.removeEventListener("authChanged", updateUser);
      window.removeEventListener("storage", updateUser);
    };
  }, []);

  // Scroll to the requested dashboard section after navigation.
  useEffect(() => {
    if (location.pathname === "/dashboard" &&
        location.hash === "#appointments") {
      const timer = setTimeout(() => {
        document.getElementById("appointments")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);

  const closeMenu = () => {
    setMenuOpen(false);
    setProfileOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    closeMenu();

    window.dispatchEvent(new Event("authChanged"));
    navigate("/");
  };

  const loggedIn = Boolean(
    localStorage.getItem("token") && user
  );

  const initials = user?.name
    ?.split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-icon">
            <HeartPulse size={25} />
          </span>

          <span>
            Heal<span className="logo-highlight">Link</span>
          </span>
        </Link>

        {/* Mobile menu button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Main navigation */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/doctors" onClick={closeMenu}>Find Doctors</NavLink>
          <NavLink to="/reviews" onClick={closeMenu}>Reviews</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About Us</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact Us</NavLink>
        </nav>

        {/* Authentication section */}
        <div className="nav-actions">

          {loggedIn ? (
            <div className="nav-profile">

              {/* Profile button */}
              <button
                className="nav-profile-trigger"
                onClick={() => setProfileOpen(!profileOpen)}
                aria-expanded={profileOpen}
                aria-label="Open patient profile menu"
              >
                <span className="nav-profile-avatar">
                  {initials || <UserRound size={19} />}
                </span>

                <span className="nav-profile-name">
                  {user.name?.split(" ")[0] || "My Account"}
                </span>

                <ChevronDown size={16} />
              </button>

              {/* Profile dropdown */}
              {profileOpen && (
                <div className="nav-profile-dropdown">

                  <div className="nav-dropdown-user">
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                  </div>

                  {/* Dashboard navigation */}
                  <Link
                    to="/dashboard"
                    onClick={closeMenu}
                  >
                    <LayoutDashboard size={17} />
                    My Dashboard
                  </Link>

                  {/* Appointments navigation */}
                  <Link
                    to="/dashboard#appointments"
                    onClick={closeMenu}
                  >
                    <CalendarDays size={17} />
                    My Appointments
                  </Link>

                  {/* Logout */}
                  <button onClick={handleLogout}>
                    <LogOut size={17} />
                    Logout
                  </button>

                </div>
              )}

            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="login-link"
                onClick={closeMenu}
              >
                Login
              </Link>

              <Link
                to="/register"
                className="signup-link"
                onClick={closeMenu}
              >
                Get Started
              </Link>
            </>
          )}

        </div>
      </div>
    </header>
  );
}

export default Navbar;
