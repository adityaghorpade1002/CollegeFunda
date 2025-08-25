import React, { useState } from 'react';
import './ReviewPage.css';

// Sample data for TechFlow Solutions
const reviewSummary = {
  average: 4.6,
  total: 892,
  categories: [
    { name: "Quality", score: 4.6, color: "#10b981" },
    { name: "Support", score: 4.4, color: "#3b82f6" },
    { name: "Value", score: 4.5, color: "#f59e0b" },
    { name: "Delivery", score: 4.7, color: "#8b5cf6" },
  ],
};

const customerReviews = [
  {
    id: 1,
    name: "Sarah M., San Francisco",
    date: "Jan 15, 2025",
    rating: 5,
    title: "Outstanding service and product quality!",
    content: "I've been using TechFlow Solutions for over a year now, and I'm consistently impressed with their attention to detail and customer service. The team goes above and beyond to ensure everything works perfectly.",
    verified: true
  },
  {
    id: 2,
    name: "Michael Chen, Seattle",
    date: "Jan 12, 2025",
    rating: 4,
    title: "Great experience with minor room for improvement",
    content: "Really solid service overall. The delivery was fast and the product quality exceeded my expectations. The only minor issue was the initial setup process could be more streamlined.",
    verified: true
  },
  {
    id: 3,
    name: "Emma Rodriguez, Austin",
    date: "Jan 10, 2025",
    rating: 5,
    title: "Exceeded all my expectations",
    content: "From the moment I placed my order to the final delivery, everything was seamless. The customer support team was incredibly helpful and responsive. This is exactly what I was looking for!",
    verified: false
  },
  {
    id: 4,
    name: "David Park, New York",
    date: "Jan 8, 2025",
    rating: 4,
    title: "Reliable and professional service",
    content: "I've worked with several companies in this space, and TechFlow definitely stands out. Their communication is clear, delivery is on time, and the quality is consistent.",
    verified: true
  },
  {
    id: 5,
    name: "Lisa Thompson, Denver",
    date: "Jan 5, 2025",
    rating: 3,
    title: "Good service but could be better",
    content: "The product itself is decent and does what it's supposed to do. However, I had some issues with the initial delivery timing and had to follow up multiple times.",
    verified: false
  },
  {
    id: 6,
    name: "James Wilson, Miami",
    date: "Jan 3, 2025",
    rating: 5,
    title: "Absolutely fantastic experience!",
    content: "Top-notch quality and service. The team was professional, responsive, and delivered exactly what was promised. I couldn't be happier with my experience.",
    verified: true
  },
  {
    id: 7,
    name: "Rachel Kim, Portland",
    date: "Dec 28, 2024",
    rating: 4,
    title: "Very satisfied with the results",
    content: "Great product quality and fast delivery. The customer service team was helpful when I had questions. Would definitely recommend to others looking for reliable service.",
    verified: true
  },
  {
    id: 8,
    name: "Alex Johnson, Chicago",
    date: "Dec 25, 2024",
    rating: 5,
    title: "Perfect solution for my needs",
    content: "Everything worked flawlessly from start to finish. The attention to detail and quality of service is impressive. This company really knows what they're doing.",
    verified: false
  }
];

// Helper: Generate stars with half-star support
const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push("★");
    } else if (rating >= i - 0.5) {
      stars.push("⯨");
    } else {
      stars.push("☆");
    }
  }
  return <span className="star-rating">{stars.join(" ")}</span>;
};

// Component for category bar
const CategoryBar = ({ name, score, color }) => (
  <div className="category-row">
    <span className="category-label">{name}</span>
    <div className="bar-track">
      <div
        className="bar-fill"
        style={{
          width: `${(score / 5) * 100}%`,
          backgroundColor: color,
        }}
      />
    </div>
    <span className="category-score">{score.toFixed(1)}</span>
  </div>
);

// Review card component
const ReviewCard = ({ review }) => (
  <div className="review-card">
    <div className="review-header">
      <div className="reviewer-info">
        <strong>{review.name}</strong>
        {review.verified && <span className="verified-badge">✓ Verified</span>}
      </div>
      <span className="review-date">{review.date}</span>
    </div>
    <StarRating rating={review.rating} />
    <h4 className="review-title">{review.title}</h4>
    <p className="review-text">{review.content}</p>
  </div>
);

export default function ReviewPage() {
  const [ratingFilter, setRatingFilter] = useState('all');
  const [verifiedFilter, setVerifiedFilter] = useState('all');

  // Filter reviews based on selected filters
  const filteredReviews = customerReviews.filter(review => {
    const ratingMatch = ratingFilter === 'all' || review.rating.toString() === ratingFilter;
    const verifiedMatch = verifiedFilter === 'all' || 
      (verifiedFilter === 'verified' && review.verified) ||
      (verifiedFilter === 'unverified' && !review.verified);
    
    return ratingMatch && verifiedMatch;
  });

  return (
    <div className="review-wrapper">
      {/* LEFT: Summary Section */}
      <aside className="review-summary">
        <h2>Customer Ratings</h2>
        <div className="avg-score">{reviewSummary.average.toFixed(1)}</div>
        <StarRating rating={reviewSummary.average} />
        <p className="total-reviews">Based on {reviewSummary.total} ratings</p>

        <div className="category-list">
          {reviewSummary.categories.map((cat, index) => (
            <CategoryBar key={index} {...cat} />
          ))}
        </div>
      </aside>

      {/* RIGHT: Reviews Section */}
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
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>
        </div>

        <div className="reviews-scroll-container">
          <div className="reviews-list">
            {filteredReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}