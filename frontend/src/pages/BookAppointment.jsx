
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CalendarDays, Clock, CheckCircle, ArrowLeft } from "lucide-react";
import API from "../services/api";

function BookAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const response = await API.get(`/doctors/${id}`);
        setDoctor(response.data.data);
      } catch (err) {
        setError("Unable to load doctor information.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [id]);

  const today = new Date().toISOString().split("T")[0];

  const handleBooking = async (e) => {
    e.preventDefault();
    setError("");

    if (!date || !time) {
      setError("Please select an appointment date and time.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await API.post("/appointments", {
        doctorId: id,
        date,
        time,
        reason,
      });

      setConfirmation(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to book appointment. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="status-message">Loading...</div>;
  }

  if (!doctor) {
    return (
      <div className="status-message">
        {error || "Doctor not found."}
        <button onClick={() => navigate("/doctors")}>Back to doctors</button>
      </div>
    );
  }

  if (confirmation) {
    return (
      <main className="booking-page">
        <section className="confirmation-card">
          <CheckCircle size={58} />
          <h1>Appointment Request Submitted!</h1>
          <p>Your appointment request has been recorded.</p>

          <div className="confirmation-details">
            <p><strong>Doctor:</strong> {doctor.name}</p>
            <p><strong>Specialization:</strong> {doctor.specialization}</p>
            <p><strong>Date:</strong> {date}</p>
            <p><strong>Time:</strong> {time}</p>
          </div>

          <button
            className="search-btn"
            onClick={() => navigate("/dashboard")}
          >
            Go to Dashboard
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="booking-page">
      <section className="booking-card">
        <button
          className="back-link"
          type="button"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={17} /> Back
        </button>

        <span className="profile-tag">APPOINTMENT BOOKING</span>
        <h1>Book Your Appointment</h1>
        <p className="booking-intro">
          Select your preferred date and time.
        </p>

        <div className="booking-doctor">
          <div className="doctor-avatar">
            {doctor.name?.split(" ").slice(-2).map((part) => part[0]).join("")}
          </div>
          <div>
            <h3>{doctor.name}</h3>
            <p>{doctor.specialization}</p>
            <p>Consultation fee: ₹{doctor.consultationFee}</p>
          </div>
        </div>

        <form onSubmit={handleBooking}>
          <div className="filter-field">
            <label><CalendarDays size={16} /> Appointment Date</label>
            <input
              type="date"
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="filter-field">
            <label><Clock size={16} /> Preferred Time</label>
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            >
              <option value="">Select a time</option>
              <option value="09:00 AM">09:00 AM</option>
              <option value="10:00 AM">10:00 AM</option>
              <option value="11:00 AM">11:00 AM</option>
              <option value="12:00 PM">12:00 PM</option>
              <option value="02:00 PM">02:00 PM</option>
              <option value="03:00 PM">03:00 PM</option>
              <option value="04:00 PM">04:00 PM</option>
              <option value="05:00 PM">05:00 PM</option>
            </select>
          </div>

          <div className="filter-field">
            <label>Reason for Appointment (Optional)</label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Briefly describe your concern..."
              rows="4"
            />
          </div>

          {error && <p className="error-message">{error}</p>}

          <button
            type="submit"
            className="search-btn booking-submit"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Confirm Appointment"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default BookAppointment;
