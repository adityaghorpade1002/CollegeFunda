import React, { useState, useEffect } from 'react';
import './ReviewPage.css';
import { getReviewData } from '../api/College';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

// Helper: StarRating component (no changes)
const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} />);
    } else if (rating >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} />);
    } else {
      stars.push(<FaRegStar key={i} />);
    }
  }
  // You can apply color and size directly via props or CSS
  return <div className="star-rating" style={{ color: '#f59e0b' }}>{stars}</div>;
};

// FIXED #1: Update ReviewCard to use the real data fields from your API
const ReviewCard = ({ review }) => {
  // Safely access nested student profile data with optional chaining (?.)
  const studentName = review.students?.students_profile
    ? `${review.students.students_profile.firstname} ${review.students.students_profile.lastname || ''}`.trim()
    : "Anonymous";

  // Format the ISO date string into a readable format
  const reviewDate = new Date(review.created_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });

  return (
    <div className="review-card">
      <div className="review-header">
        <div className="reviewer-info">
          <strong>{studentName}</strong>
          {/* Use 'verify' from your schema */}
          {review.verify && <span className="verified-badge">✓ Verified</span>}
        </div>
        <span className="review-date">{reviewDate}</span>
      </div>
      <StarRating rating={review.rating} />
      {/* Use fields from your schema for title and content */}
      <h4 className="review-title">{review.review || "A Review"}</h4>
      <p className="review-text">{review.user_experience || "User Experience Here"}</p>
    </div>
  );
};


export default function ReviewPage({ collegeId }) {
  const [ratingFilter, setRatingFilter] = useState('all');
  const [verifiedFilter, setVerifiedFilter] = useState('all');
  
  const [reviewData, setReviewData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!collegeId) {
      setLoading(false);
      return;
    }
    const loadReviews = async () => {
      try {
        setLoading(true);
        const data = await getReviewData(collegeId);
        setReviewData(data);
         if (data && data.summary && data.summary.average) {
          localStorage.setItem(`college_${collegeId}_avgRating`, data.summary.average);
        }
      } catch (err) {
        setError("Failed to load reviews. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    loadReviews();
  }, [collegeId]);
  
  if (loading) return <div className="status-message">Loading reviews...</div>;
  if (error) return <div className="status-message error">{error}</div>;
  if (!reviewData) return <div className="status-message">No review data available.</div>;

  // FIXED #2: Update filtering logic to use 'verify' from your schema
  const filteredReviews = reviewData.reviews.filter(review => {
    const ratingMatch = ratingFilter === 'all' || review.rating.toString() === ratingFilter;
    const verifiedMatch = verifiedFilter === 'all' ||
      (verifiedFilter === 'verified' && review.verify) ||
      (verifiedFilter === 'unverified' && !review.verify);
    
    return ratingMatch && verifiedMatch;
  });

  return (
    <div className="review-wrapper">
      <aside className="review-summary">
        <h2>Customer Ratings</h2>
        {reviewData.summary.total > 0 ? (
          <>
            <div className="avg-score">{reviewData.summary.average.toFixed(1)}</div>
            <StarRating rating={reviewData.summary.average} />
            <p className="total-reviews">Based on {reviewData.summary.total} ratings</p>
          </>
        ) : (
          <p>No ratings yet.</p>
        )}
      </aside>
      <section className="reviews-section">
        <div className="reviews-header">
          <h3>Customer Reviews ({filteredReviews.length})</h3>
          <div className="filters">
            <select 
              value={verifiedFilter} 
              onChange={(e) => setVerifiedFilter(e.target.value)}
            >
              <option value="all">All Reviews</option>
              <option value="verified">Verified Only</option>
              <option value="unverified">Unverified Only</option>
            </select>
            <select 
              value={ratingFilter} 
              onChange={(e) => setRatingFilter(e.target.value)}
            >
              <option value="all">All Ratings</option>
              {/* Options for 5 to 1 stars */}
            </select>
          </div>
        </div>
        <div className="reviews-scroll-container">
          <div className="reviews-list">
            {filteredReviews.length > 0 ? (
              // FIXED #3: Use 'review_id' from your schema as the unique key
              filteredReviews.map((review) => (
                <ReviewCard key={review.review_id} review={review} />
              ))
            ) : (
              <p>No reviews match the current filters.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}