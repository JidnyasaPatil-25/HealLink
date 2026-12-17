
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Star,
  MessageSquare,
  Send,
  UserRound,
} from "lucide-react";
import API from "../services/api";
import reviewsIllustration from "../assets/reviews-background.png";

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loggedIn = Boolean(localStorage.getItem("token"));

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [reviewResponse, doctorResponse] = await Promise.all([
        API.get("/reviews"),
        API.get("/doctors"),
      ]);

      setReviews(reviewResponse.data.data || []);
      setDoctors(doctorResponse.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load reviews. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!localStorage.getItem("token")) {
      setError("Please log in to submit a review.");
      return;
    }

    if (!doctorId) {
      setError("Please select a doctor.");
      return;
    }

    if (comment.trim().length < 5) {
      setError("Your review must contain at least 5 characters.");
      return;
    }

    try {
      setSubmitting(true);

      await API.post("/reviews", {
        doctorId,
        rating,
        comment: comment.trim(),
      });

      setComment("");
      setRating(5);
      setDoctorId("");

      setSuccess("Thank you! Your review has been submitted.");

      await fetchData();
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Your session has expired. Please log in again.");
      } else {
        setError(
          err.response?.data?.message ||
          "Unable to submit your review. Please try again."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="reviews-page">

      <section className="page-banner">
        <span>REAL PATIENT EXPERIENCES</span>
        <h1>Patient Reviews</h1>
        <p>
          Read experiences and feedback shared by patients
          in our community.
        </p>
      </section>

      <section className="reviews-content">

        {/* Top section: Illustration + Share Experience form */}
        <div className="reviews-showcase">

          <div className="reviews-illustration">
            <img
              src={reviewsIllustration}
              alt="Patient reviews and doctor ratings illustration"
            />
          </div>

          {/* Share Your Experience card */}
          <section className="review-form-section">
            <h2>Share Your Experience</h2>

            <p>
              Your feedback helps other patients make informed decisions.
            </p>

            {!loggedIn ? (
              <div className="status-message">
                <UserRound size={30} />
                <h3>Login Required</h3>
                <p>Please log in to share your experience.</p>

                <Link to="/login" className="search-btn">
                  Login to Submit a Review
                </Link>
              </div>
            ) : (
              <form className="review-form" onSubmit={handleSubmit}>

                <div className="filter-field">
                  <label>Select Doctor</label>

                  <select
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    required
                  >
                    <option value="">Choose a doctor</option>

                    {doctors.map((doctor) => (
                      <option key={doctor._id} value={doctor._id}>
                        {doctor.name} - {doctor.specialization}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-field">
                  <label>Your Rating</label>

                  <div className="rating-selector">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        className={
                          value <= rating
                            ? "rating-star active"
                            : "rating-star"
                        }
                        onClick={() => setRating(value)}
                        aria-label={`${value} star${value > 1 ? "s" : ""}`}
                        aria-pressed={rating === value}
                      >
                        <Star fill="currentColor" size={27} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="filter-field">
                  <label>Your Review</label>

                  <textarea
                    rows="4"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your experience..."
                    minLength="5"
                    maxLength="1000"
                    required
                  />

                  <small>{comment.length}/1000 characters</small>
                </div>

                {error && (
                  <p className="error-message">{error}</p>
                )}

                {success && (
                  <p className="success-message">{success}</p>
                )}

                <button
                  type="submit"
                  className="search-btn"
                  disabled={submitting || loading}
                >
                  <Send size={17} />
                  {submitting ? "Submitting..." : "Submit Review"}
                </button>

              </form>
            )}
          </section>

        </div>

        {/* Patient reviews below the illustration and form */}
        <section className="reviews-list-section">

          <div className="reviews-heading">
            <MessageSquare size={25} />

            <div>
              <h2>What Patients Say</h2>
              <p>Experiences shared by our patients</p>
            </div>
          </div>

          {loading ? (
            <div className="status-message">
              Loading reviews...
            </div>
          ) : reviews.length === 0 ? (
            <div className="status-message">
              <MessageSquare size={35} />
              <h3>No reviews yet</h3>
              <p>
                Be the first to share your experience with a doctor.
              </p>
            </div>
          ) : (
            <div className="reviews-grid">
              {reviews.map((review) => (
                <article className="review-card" key={review._id}>

                  <div className="review-card-top">
                    <div className="review-avatar">
                      <UserRound size={22} />
                    </div>

                    <div className="review-author">
                      <strong>
                        {review.patient?.name || "Patient"}
                      </strong>

                      <span>
                        {review.doctor?.name || "HealLink Doctor"}
                        {review.doctor?.specialization
                          ? ` - ${review.doctor.specialization}`
                          : ""}
                      </span>
                    </div>
                  </div>

                  <div className="review-stars">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        size={17}
                        fill={
                          index < review.rating
                            ? "currentColor"
                            : "none"
                        }
                      />
                    ))}
                  </div>

                  <p className="review-comment">
                    {review.comment}
                  </p>

                </article>
              ))}
            </div>
          )}

          {error && reviews.length > 0 && (
            <p className="error-message">{error}</p>
          )}

        </section>

      </section>
    </main>
  );
}

export default Reviews;
