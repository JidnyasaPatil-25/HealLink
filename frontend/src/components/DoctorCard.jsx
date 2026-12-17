import { Link } from "react-router-dom";
import {
  MapPin,
  BriefcaseMedical,
  Star,
  IndianRupee,
  CalendarDays,
} from "lucide-react";

function DoctorCard({ doctor }) {
  return (
    <div className="doctor-card">
      <div className="doctor-card-top">
        <div className="doctor-avatar">
          {doctor.name?.split(" ").slice(-2).map((part) => part[0]).join("")}
        </div>

        <div className="doctor-rating">
          <Star size={15} fill="currentColor" />
          <span>{doctor.rating || "New"}</span>
        </div>
      </div>

      <div className="doctor-info">
        <h3>{doctor.name}</h3>
        <p className="doctor-specialization">{doctor.specialization}</p>
        <p className="doctor-qualification">{doctor.qualification}</p>

        <div className="doctor-details">
          <span>
            <BriefcaseMedical size={16} />
            {doctor.experience} years experience
          </span>

          <span>
            <MapPin size={16} />
            {doctor.location}
          </span>

          <span>
            <IndianRupee size={16} />
            {doctor.consultationFee} consultation fee
          </span>
        </div>
      </div>

      <div className="doctor-card-bottom">
        <span className={doctor.available ? "available" : "unavailable"}>
          {doctor.available ? "Available" : "Currently unavailable"}
        </span>

        <Link to={`/doctors/${doctor._id}`} className="view-doctor-btn">
          <CalendarDays size={16} />
          View Profile
        </Link>
      </div>
    </div>
  );
}

export default DoctorCard;