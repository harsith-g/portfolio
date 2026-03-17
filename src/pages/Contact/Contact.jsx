import "./Contact.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {

  return (
    <div className="contact" id="contact">

      <div className="title">
        <h2>Contact Me</h2>
      </div>

      <div className="contact-container">

        {/* LEFT INFO */}
        <div className="contact-info">

          <h3>Get In Touch</h3>

          <p>
            Open to internship and entry-level data analyst roles.
            Feel free to reach out for opportunities or collaborations.
          </p>

          <div className="info-item">
            <FaEnvelope className="contact-icon"/>
            <span>harsam010@gmail.com</span>
          </div>

          <div className="info-item">
            <FaPhone className="contact-icon"/>
            <span>+91 9629555002</span>
          </div>

          <div className="info-item">
            <FaMapMarkerAlt className="contact-icon"/>
            <a
              href="https://maps.app.goo.gl/Yc6ZJzBj9gv6Am2C8"
              target="_blank"
              rel="noreferrer"
              style={{color:"inherit", textDecoration:"none"}}
            >
              Tamil Nadu, India
            </a>
          </div>

        </div>

        {/* RIGHT FORM */}
        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <textarea
            placeholder="Your Message"
            rows="6"
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </div>
  );

}

export default Contact;
