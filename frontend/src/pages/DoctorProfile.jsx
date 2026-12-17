
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  BriefcaseMedical,
  Star,
  IndianRupee,
  CalendarDays,
  GraduationCap,
} from "lucide-react";
import API from "../services/api";

function DoctorProfile() {
  const { id } = useParams();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const response = await API.get(`/doctors/${id}`);
        setDoctor(response.data.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load doctor profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [id]);

  if (loading) {
    return <div className="status-message">Loading doctor profile...</div>;
  }

  if (error || !doctor) {
    return (
      <div className="status-message error-message">
        {error || "Doctor not found."}
        <p><Link to="/doctors">Back to doctors</Link></p>
      </div>
    );
  }

  return (
    <main className="profile-page">
      <section className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {doctor.name?.split(" ").slice(-2).map((part) => part[0]).join("")}
          </div>

          <div>
            <span className="profile-tag">DOCTOR PROFILE</span>
            <h1>{doctor.name}</h1>
            <p>{doctor.specialization}</p>
            <div className="profile-rating">
              <Star size={17} fill="currentColor" />
              {doctor.rating || "New"} Rating
            </div>
          </div>
        </div>

        <div className="profile-details">
          <div>
            <GraduationCap />
            <span><strong>Qualification</strong>{doctor.qualification}</span>
          </div>

          <div>
            <BriefcaseMedical />
            <span><strong>Experience</strong>{doctor.experience} years</span>
          </div>

          <div>
            <MapPin />
            <span><strong>Location</strong>{doctor.location}</span>
          </div>

          <div>
            <IndianRupee />
            <span><strong>Consultation Fee</strong>₹{doctor.consultationFee}</span>
          </div>
        </div>

        <div className="profile-availability">
          <span className={doctor.available ? "available" : "unavailable"}>
            {doctor.available ? "Currently Available" : "Currently Unavailable"}
          </span>
        </div>

        {doctor.available && (
          <Link
            to={`/book-appointment/${doctor._id}`}
            className="search-btn profile-book-btn"
          >
            <CalendarDays size={18} />
            Book Appointment
          </Link>
        )}

        <Link to="/doctors" className="back-link">
          Back to all doctors
        </Link>
      </section>
    </main>
  );
}

export default DoctorProfile;
