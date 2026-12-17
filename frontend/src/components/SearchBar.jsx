import { useState } from "react";
import { Search, MapPin, Stethoscope } from "lucide-react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const navigate = useNavigate();

  const [specialization, setSpecialization] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (specialization) {
      params.set("specialization", specialization);
    }

    if (location.trim()) {
      params.set("location", location.trim());
    }

    navigate(`/doctors?${params.toString()}`);
  };

  return (
    <form className="search-container" onSubmit={handleSearch}>
      <div className="search-field">
        <Stethoscope size={20} />
        <div>
          <label htmlFor="specialization">Specialization</label>
          <select
            id="specialization"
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
      </div>

      <div className="search-field">
        <MapPin size={20} />
        <div>
          <label htmlFor="location">Location</label>
          <input
            id="location"
            type="text"
            placeholder="Enter city (e.g. Pune)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
      </div>

      <button type="submit" className="search-btn">
        <Search size={18} />
        Search Doctors
      </button>
    </form>
  );
}

export default SearchBar;