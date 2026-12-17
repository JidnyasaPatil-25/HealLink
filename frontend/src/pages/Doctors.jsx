
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Search } from "lucide-react";
import API from "../services/api";
import DoctorCard from "../components/DoctorCard";

function Doctors() {
  const [searchParams] = useSearchParams();

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [specialization, setSpecialization] = useState(
    searchParams.get("specialization") || ""
  );
  const [location, setLocation] = useState(
    searchParams.get("location") || ""
  );
  const [minFee, setMinFee] = useState("");
  const [maxFee, setMaxFee] = useState("");
  const [minExperience, setMinExperience] = useState("");

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      setError("");

      const params = {};

      if (specialization) params.specialization = specialization;
      if (location.trim()) params.location = location.trim();
      if (minFee !== "") params.minFee = minFee;
      if (maxFee !== "") params.maxFee = maxFee;
      if (minExperience !== "") params.minExperience = minExperience;

      const response = await API.get("/doctors", { params });

      setDoctors(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load doctors. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDoctors();
  };

  const clearFilters = () => {
    setSpecialization("");
    setLocation("");
    setMinFee("");
    setMaxFee("");
    setMinExperience("");
    
    API.get("/doctors")
      .then((response) => setDoctors(response.data.data || []))
      .catch(() => setError("Unable to load doctors."))
      .finally(() => setLoading(false));
  };

  return (
    <main className="doctors-page">
      <section className="page-banner">
        <span>OUR MEDICAL NETWORK</span>
        <h1>Find Your Doctor</h1>
        <p>Discover healthcare professionals who can help you on your health journey.</p>
      </section>

      <section className="doctors-content">
        <form className="filter-panel" onSubmit={handleSearch}>
          <h3><SlidersHorizontal size={20} /> Find the right match</h3>

          <div className="filter-grid">
            <div className="filter-field">
              <label>Specialization</label>
              <select
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
              >
                <option value="">All Specializations</option>
                <option value="Cardiologist">Cardiologist</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Dentist">Dentist</option>
                <option value="Neurologist">Neurologist</option>
              </select>
            </div>

            <div className="filter-field">
              <label>Location</label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter city"
              />
            </div>

            <div className="filter-field">
              <label>Minimum Fee (₹)</label>
              <input
                type="number"
                min="0"
                value={minFee}
                onChange={(e) => setMinFee(e.target.value)}
                placeholder="e.g. 300"
              />
            </div>

            <div className="filter-field">
              <label>Maximum Fee (₹)</label>
              <input
                type="number"
                min="0"
                value={maxFee}
                onChange={(e) => setMaxFee(e.target.value)}
                placeholder="e.g. 800"
              />
            </div>

            <div className="filter-field">
              <label>Minimum Experience (years)</label>
              <input
                type="number"
                min="0"
                value={minExperience}
                onChange={(e) => setMinExperience(e.target.value)}
                placeholder="e.g. 5"
              />
            </div>
          </div>

          <div className="filter-actions">
            <button type="submit" className="search-btn">
              <Search size={17} /> Apply Filters
            </button>

            <button type="button" className="clear-btn" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        </form>

        <div className="results-heading">
          <div>
            <h2>Available Doctors</h2>
            <p>Doctors matching your search</p>
          </div>

          {!loading && <span>{doctors.length} doctors found</span>}
        </div>

        {loading ? (
          <div className="status-message">Loading doctors...</div>
        ) : error ? (
          <div className="status-message error-message">{error}</div>
        ) : doctors.length === 0 ? (
          <div className="status-message">
            <h3>No doctors found</h3>
            <p>Try changing your search or clearing the filters.</p>
          </div>
        ) : (
          <div className="doctors-grid">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor._id} doctor={doctor} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Doctors;
