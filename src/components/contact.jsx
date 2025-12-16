import React from "react";

export default function Contact() {
  return (
    <section className="contact reveal" id="Contact">
      <h3>Get In Touch</h3>

      <div className="contact-grid">
        <div>
          <h4>Contact Information</h4>
          <p>Email: your@email.com</p>
          <p>Location: India</p>
        </div>

        <form onSubmit={(e) => {
          e.preventDefault();
          e.target.reset();
          alert("Submitted successfully");
        }}>
          <label>Your Name</label>
          <input type="text" required />

          <label>Your Email</label>
          <input type="email" required />

          <label>Subject</label>
          <input type="text" />

          <label>Message</label>
          <textarea rows="4"></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}
