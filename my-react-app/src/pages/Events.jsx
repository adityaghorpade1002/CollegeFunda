import React from "react";
import "./Events.css";

const eventsData = [
  {
    name: "Tech Fest 2025",
    date: "March 15–17, 2025",
    location: "IIT Bombay",
    description:
      "India’s largest student-run technical festival with workshops, coding hackathons, and AI challenges.",
    guests: ["Sundar Pichai (CEO, Google)", "N. R. Narayana Murthy (Infosys Founder)"],
  },
  {
    name: "Cultural Fest - AAROHAN",
    date: "April 5–7, 2025",
    location: "Delhi University",
    description:
      "A grand cultural extravaganza with dance, drama, music competitions, and celebrity performances.",
    guests: ["Arijit Singh (Singer)", "Elon Musk (Chairman, Tesla and Space X)"],
  },
  {
    name: "Entrepreneurship Summit",
    date: "May 12–13, 2025",
    location: "IIM Ahmedabad",
    description:
      "Meet startup founders, attend pitch competitions, and network with top investors & mentors.",
    guests: ["Ritesh Agarwal (Founder, OYO)", "Vani Kola (Managing Director, Kalaari Capital)"],
  },
  {
    name: "Sports Meet 2025",
    date: "June 20–23, 2025",
    location: "BITS Pilani",
    description:
      "National-level inter-college sports meet featuring cricket, football, athletics, and more.",
    guests: ["MS Dhoni (Cricketer)", "P. V. Sindhu (Athlete, Badminton Champion)"],
  },
];

export default function Events() {
  return (
    <div className="events-container">
      <header className="events-header">
        <h1>Upcoming College Events</h1>
        <p>
          Explore exciting events happening in top colleges across India.
          Participate, learn, and network with industry leaders and celebrities.
        </p>
      </header>

      <div className="events-grid">
        {eventsData.map((event, index) => (
          <div className="event-card" key={index}>
            <div className="event-date">{event.date}</div>
            <h2>{event.name}</h2>
            <p className="event-location">📍 {event.location}</p>
            <p className="event-desc">{event.description}</p>
            <h3>Guests & Honors</h3>
            <ul className="guest-list">
              {event.guests.map((guest, i) => (
                <li key={i}>✨ {guest}</li>
              ))}
            </ul>
            <button className="register-btn">Register Now</button>
          </div>
        ))}
      </div>

      <section className="events-cta">
        <h2>Don’t Miss Out!</h2>
        <p>
          Stay updated with the latest fests, workshops, and cultural programs.
          Be part of the action!
        </p>
        <button className="subscribe-btn">Subscribe for Updates</button>
      </section>
    </div>
  );
}