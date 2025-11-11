// src/pages/FAQPage.jsx
import React, { useState } from "react";
import "./FAQPage.css";

const faqData = [
  { q: "What is CollegeFunda?", a: "CollegeFunda is a platform that helps students explore colleges, compare programs, understand fees, placements, and make informed admission decisions." },
  { q: "How do I apply for admission?", a: "You can use the 'Apply Now' button on the course details page. The platform guides you through an easy form submission process." },
  { q: "Is CollegeFunda free to use?", a: "Yes, browsing colleges, courses, and basic features are completely free for students." },
  { q: "Do I need to create an account?", a: "You can browse without an account, but login is required to apply for courses, track applications, and contact counselors." },
  { q: "How can I contact support?", a: "Use the 'Contact Us' page or chat support available in the footer." },
  { q: "Can I compare two colleges?", a: "Yes, you can use the compare feature to view placements, fees, infrastructure, and other key highlights side-by-side." },
  { q: "Are the college details verified?", a: "Yes, all information is taken from official college sources and verified by our research team." },
  { q: "What documents are required during application?", a: "Basic documents like Class 10/12 Marksheet, ID proof, and Passport size photograph are required while applying." },
  { q: "Is online payment safe on the platform?", a: "Yes, we use secure payment gateways with encrypted transactions." },
  { q: "Can I edit my submitted application?", a: "Yes, you can edit your application before final submission or verification stage." },
  { q: "How do I track my application status?", a: "Login to your dashboard → Go to 'My Applications' → View status updates in real-time." },
  { q: "What if I forget my login details?", a: "Use the 'Forgot Password' or 'Login using OTP' option to recover your account." },
  { q: "Do you offer counseling services?", a: "Yes, students can request free career and admission guidance from our counselors." },
  { q: "How updated are placement records?", a: "Placement and recruiters list is updated yearly and verified by official placement cells." },
  { q: "Can international students apply?", a: "Yes, many colleges support international admissions. Requirements vary by institute." },
  { q: "How can I check eligibility for a course?", a: "Course pages include eligibility criteria, entrance exams, required scores, and age limits." },
  { q: "Are hostel details available?", a: "Yes, hostel availability, cost, and room details are displayed in the college overview section." },
  { q: "How do I get scholarship information?", a: "Check the 'Scholarship' section for college-specific and government-funded scholarships." },
  { q: "Is there a mobile app available?", a: "Mobile app is currently under development and will be available soon on Play Store." },
  { q: "Can I save colleges to view later?", a: "Yes, use the ‘Add to Wishlist’ option when logged in." },
  { q: "How do I know if a college is good?", a: "We recommend checking placements, fees vs ROI, accreditation, faculty, and student reviews." },
  { q: "Does CollegeFunda influence college rankings?", a: "No, rankings are based on independent government and authorized rating agencies." },
  { q: "Can I apply to multiple colleges at once?", a: "Yes, you can apply to multiple institutes directly through CollegeFunda's application dashboard." },
  { q: "What is the response time from colleges?", a: "Typically within 24–72 hours after submitting your application." },
  { q: "Is personal information kept private?", a: "Absolutely. We follow strict data security policies and do not share information without consent." },
];

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
<div className="faq-container">
  <h1 className="faq-title">Frequently Asked Questions</h1>

  <div className="faq-masonry">
    {faqData.map((item, index) => (
      <div
        key={index}
        className={`faq-item ${openIndex === index ? "open" : ""}`}
        onClick={() => toggleFAQ(index)}
      >
        <div className="faq-question">
          <span>{item.q}</span>
          <span className="arrow">{openIndex === index ? "−" : "+"}</span>
        </div>
        <div className="faq-answer">
          <p>{item.a}</p>
        </div>
      </div>
    ))}
  </div>
</div>
  );
};

export default FAQPage;