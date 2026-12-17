
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  User,
  CalendarDays,
  Clock,
  MapPin,
  LogOut,
  Stethoscope,
  Mail,
  HeartPulse,
} from "lucide-react";
import API from "../services/api";
import dashboardBackground from "../assets/heallink-doctors-bg.png";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const fetchAppointments = async () => {
      try {
        const response = await API.get("/appointments/my");
        setAppointments(response.data.data || []);
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          window.dispatchEvent(new Event("authChanged"));
          navigate("/login");
          return;
        }

        setError(
          err.response?.data?.message ||
          "Unable to load your appointments."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("authChanged"));
    navigate("/");
  };

  return (
    <main className="dashboard-page">

      {/* Healthcare background hero */}
      <section
        className="dashboard-hero"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(239, 248, 255, 0.98) 0%,
              rgba(239, 248, 255, 0.90) 34%,
              rgba(239, 248, 255, 0.10) 75%
            ),
            url("${dashboardBackground}")
          `,
        }}
      >
        <div className="dashboard-hero-content">
          <span className="profile-tag">
            <HeartPulse size={15} /> PATIENT DASHBOARD
          </span>

          <h1>Hello, {user?.name || "Patient"}!</h1>

          <p>
            Your health journey matters to us.
            Manage your appointments and stay connected with your doctors.
          </p>

          <div className="dashboard-hero-actions">
            <Link to="/doctors" className="dashboard-hero-book-btn">
              <Stethoscope size={18} />
              Find a Doctor
            </Link>

            <button
              className="dashboard-hero-logout"
              onClick={handleLogout}
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>
        </div>
      </section>

      {/* Patient details and appointments */}
      <section className="dashboard-content-grid">

        {/* Patient Profile */}
        <article className="dashboard-profile">
          <div className="dashboard-card-heading">
            <div className="dashboard-profile-icon">
              <User size={29} />
            </div>

            <div>
              <span className="dashboard-small-label">
                YOUR PROFILE
              </span>
              <h2>Patient Details</h2>
            </div>
          </div>

          <div className="dashboard-profile-info">
            <h3>{user?.name || "Patient"}</h3>

            <div className="dashboard-profile-detail">
              <Mail size={17} />
              <span>{user?.email || "Email not available"}</span>
            </div>

            <div className="dashboard-account-label">
              <HeartPulse size={15} />
              Patient Account
            </div>
          </div>

          <div className="dashboard-profile-footer">
            <span>Your health, our priority.</span>
          </div>
        </article>

        {/* My Appointments */}
        <section
          className="dashboard-appointments"
          id="appointments"
        >
          <div className="dashboard-section-heading">
            <div>
              <span className="dashboard-small-label">
                YOUR HEALTH SCHEDULE
              </span>

              <h2>My Appointments</h2>

              <p>Keep track of your appointment requests.</p>
            </div>

            <Link to="/doctors" className="dashboard-book-btn">
              <Stethoscope size={17} />
              Find Doctors
            </Link>
          </div>

          {loading ? (
            <div className="status-message">
              <div className="dashboard-loading-icon">
                <CalendarDays size={30} />
              </div>

              <h3>Loading appointments...</h3>

              <p>Please wait while we retrieve your appointments.</p>
            </div>
          ) : error ? (
            <div className="status-message error-message">
              {error}
            </div>
          ) : appointments.length === 0 ? (
            <div className="status-message">
              <div className="dashboard-empty-icon">
                <CalendarDays size={32} />
              </div>

              <h3>No appointments yet</h3>

              <p>
                Your appointment requests will appear here.
              </p>

              <Link to="/doctors" className="search-btn">
                Find a Doctor
              </Link>
            </div>
          ) : (
            <div className="appointments-grid">
              {appointments.map((appointment) => (
                <article
                  className="appointment-card"
                  key={appointment._id}
                >
                  <div className="appointment-card-heading">
                    <CalendarDays size={22} />

                    <span
                      className={`appointment-status ${
                        appointment.status?.toLowerCase() || "pending"
                      }`}
                    >
                      {appointment.status || "Pending"}
                    </span>
                  </div>

                  <h3>
                    {appointment.doctor?.name || "Doctor"}
                  </h3>

                  <p>
                    {appointment.doctor?.specialization || "Specialist"}
                  </p>

                  <div className="appointment-details">
                    <span>
                      <CalendarDays size={16} />
                      {appointment.date}
                    </span>

                    <span>
                      <Clock size={16} />
                      {appointment.time}
                    </span>

                    <span>
                      <MapPin size={16} />
                      {appointment.doctor?.location ||
                        "Location unavailable"}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

      </section>
    </main>
  );
}

export default Dashboard;
