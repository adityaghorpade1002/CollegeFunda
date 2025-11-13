import React, { useEffect, useRef } from "react";
import "./About.css";

export default function About() {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
        });
      },
      { threshold: 0.2 }
    );

    sectionsRef.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const setRef = (el, idx) => (sectionsRef.current[idx] = el);

  return (
    <main className="about-page">
      {/* Floating gradient orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>

      {/* HERO SECTION */}
      <section className="hero fade-up" ref={(el) => setRef(el, 0)}>
        <span className="hero-badge">
          All-in-One College Discovery & Admissions
        </span>
        <h1>
          Simplifying your <span className="highlight">college journey</span>{" "}
          with trust & clarity.
        </h1>
        <p className="subtitle">
          Explore verified college profiles, placements, hostels, exams,
          reviews, and apply — all in one place.
        </p>
        <div className="hero-actions">
          <a href="#why" className="btn btn-primary">
            Why Choose Us
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact Us
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-value">2,500+</span>
            <span className="stat-label">Colleges Listed</span>
          </div>
          <div className="stat">
            <span className="stat-value">50K+</span>
            <span className="stat-label">Student Enquiries</span>
          </div>
          <div className="stat">
            <span className="stat-value">100%</span>
            <span className="stat-label">Verified Profiles</span>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why" className="why fade-up" ref={(el) => setRef(el, 1)}>
        <h2>Why Students & Colleges Trust Us</h2>
        <p className="section-intro">
          A single platform to research, compare, and apply — built on verified
          data and transparency.
        </p>

        <div className="features-grid">
          {[
            {
              title: "Verified College Profiles",
              desc: "Fees, courses, and accreditations — updated regularly for accuracy.",
            },
            {
              title: "Admission Assistance",
              desc: "Instant applications with guided follow-ups and status tracking.",
            },
            {
              title: "Placement Insights",
              desc: "Placement stats, recruiters, and alumni success stories.",
            },
            {
              title: "Genuine Reviews",
              desc: "Verified student reviews with ratings on faculty and infrastructure.",
            },
            {
              title: "Exam Hub",
              desc: "Updated syllabus, eligibility, and cutoffs for top exams.",
            },
            {
              title: "Smart Search",
              desc: "Filter colleges by course, location, fees, and ranking.",
            },
          ].map((f, i) => (
            <article key={i} className="feature-card">
              <div className="feature-icon">🎓</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="values fade-up" ref={(el) => setRef(el, 2)}>
        <h2>Our Promise</h2>
        <div className="values-grid">
          {[
            {
              title: "Accuracy",
              desc: "Every profile is verified and updated regularly.",
            },
            {
              title: "Transparency",
              desc: "We ensure clarity on fees, cutoffs, and placements.",
            },
            {
              title: "Student-First",
              desc: "Designed for student success and usability.",
            },
            {
              title: "Security",
              desc: "Your data is encrypted and securely managed.",
            },
          ].map((v, i) => (
            <div key={i} className="value-card">
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta fade-up" ref={(el) => setRef(el, 3)}>
        <h2>Ready to Discover Your Perfect College?</h2>
        <p>
          Compare, apply, and track — all from one trusted platform made for
          students.
        </p>
        <div className="cta-buttons">
          <a href="#explore" className="btn btn-primary">
            Explore Colleges
          </a>
          <a href="#contact" className="btn btn-outline">
            Talk to Us
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="contact fade-up"
        ref={(el) => setRef(el, 4)}
      >
        <h2>Contact Us</h2>
        <p className="section-intro">
          Have questions or want to collaborate? We’d love to hear from you.
        </p>

        <div className="contact-grid">
          <div className="contact-card">
            <h3>Students & Parents</h3>
            <p>
              Get personalized guidance on courses, colleges, and scholarships.
            </p>
            <a href="/contact" className="link">
              Send a Message →
            </a>
          </div>

          <div className="contact-card">
            <h3>Colleges & Universities</h3>
            <p>
              List your institute, manage profiles, and run verified admission
              campaigns.
            </p>
            <a href="/contact" className="link">
              Partner with Us →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
