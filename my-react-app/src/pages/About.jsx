import React, { useEffect, useRef } from "react";
import "./About.css";

export default function About() {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.15 }
    );

    sectionsRef.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const setRef = (el, idx) => {
    sectionsRef.current[idx] = el;
  };

  return (
    <main className="about-page">
      {/* Floating gradient orbs for glassmorphism depth */}
      <div className="orb orb-1" aria-hidden />
      <div className="orb orb-2" aria-hidden />
      <div className="orb orb-3" aria-hidden />

      {/* HERO */}
      <section className="hero glass" ref={(el) => setRef(el, 0)}>
        <div className="hero-badge">All‑in‑One College Discovery & Admissions</div>
        <h1>
          We make choosing the <span className="highlight">right college </span> 
          simple, transparent & fast.
        </h1>
        <p className="subtitle">
          Explore verified college profiles, courses, fees, placements, hostels, exams, reviews, and apply in one place.
        </p>
        <div className="hero-new">
          <a className="btn btn-primary" href="#why">Why Choose Us</a>
          <a className="btn btn-ghost" href="#contact" >Contact Us</a>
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
            <span className="stat-label">Profile Verification</span>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why" className="why glass" ref={(el) => setRef(el, 1)}>
        <h2>Why students & colleges trust us</h2>
        <p className="section-intro">
          A single platform to research colleges, compare courses, track admissions, and connect directly with institutes.
        </p>
        <div className="features-grid">
          {[
            {
              title: "Verified College Profiles",
              desc:
                "Fees, courses, cut‑offs, syllabus, accreditations, facilities—kept accurate with our verification workflow.",
            },
            {
              title: "Admission Assistance",
              desc:
                "One‑click enquiry & application support with automated follow‑ups and status updates.",
            },
            {
              title: "Placements Insights",
              desc:
                "Year‑wise placement %, average & highest packages, top recruiters, and alumni outcomes.",
            },
            {
              title: "Genuine Reviews",
              desc:
                "Student‑written, admin‑verified reviews with category ratings for Faculty, Infra, ROI, and more.",
            },
            {
              title: "Entrance Exam Hub",
              desc:
                "Syllabus, eligibility, dates, cutoffs, and colleges accepting CAT, JEE, CUET, NEET, etc.",
            },
            {
              title: "Smart Search & Filters",
              desc:
                "Find colleges by course, city, fees, ranking, exams accepted, or distance from you.",
            },
          ].map((f, i) => (
            <article key={i} className="feature-card hover-rise">
              <div className="feature-icon" aria-hidden>🎓</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* MODULE SHOWCASE */}
      <section className="modules" ref={(el) => setRef(el, 2)}>
        <h2>Everything you need—beautifully organized</h2>
        <div className="module-grid">
          {[/* modules content same as before */].map((m, idx) => (
            <article className="module-card glass hover-pop" key={idx}>
              <header>
                <div className="bullet" aria-hidden />
                <h3>{m.name}</h3>
              </header>
              <ul className="module-points">
                {m.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* VALUES & GUARANTEES */}
      <section className="values glass" ref={(el) => setRef(el, 3)}>
        <h2>Our promise</h2>
        <div className="values-grid">
          {["Accuracy", "Transparency", "Student‑First", "Security"].map(
            (v, i) => (
              <div key={i} className="value-card">
                <h3>{v}</h3>
                <p>
                  {v === "Accuracy" &&
                    "Every profile is curated and periodically validated to keep facts current."}
                  {v === "Transparency" &&
                    "Clarity on fees, cutoffs, placements, and admissions—no hidden claims."}
                  {v === "Student‑First" &&
                    "Design and decisions revolve around student outcomes and usability."}
                  {v === "Security" &&
                    "We safeguard your data with encryption and strict access controls."}
                </p>
              </div>
            )
          )}
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-band" ref={(el) => setRef(el, 4)}>
        <div className="cta glass">
          <h2>Ready to discover your perfect college?</h2>
          <p>
            Compare courses, track admissions, and send enquiries—everything in one place.
          </p>
            <a className="btn btn-primary" href="#explore">Explore Colleges</a>
            <a className="btn btn-ghost" href="#contact">Talk to Us</a>
        </div>
      </section>

      {/* CONTACT PREVIEW */}
      <section id="contact" className="contact glass" ref={(el) => setRef(el, 5)}>
        <h2>Contact Us</h2>
        <p className="section-intro">
          Have questions or want to partner? We’d love to hear from you.
        </p>
        <div className="contact-grid">
          <div className="contact-card">
            <h3>Students & Parents</h3>
            <p>Get guidance on courses, colleges, exams, and scholarships.</p>
            <a href="/contact" className="link">Send a message →</a>
          </div>
          <div className="contact-card">
            <h3>Colleges & Universities</h3>
            <p>List your institute, update data, or run verified admission campaigns.</p>
            <a href="/contact" className="link">Partner with us →</a>
          </div>
        </div>
      </section>

    </main>
  );
}