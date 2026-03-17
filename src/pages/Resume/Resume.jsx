import "./Resume.css";
import { FaDownload, FaFilePdf } from "react-icons/fa";

function Resume() {
  return (
    <div className="resume-section" id="resume">

      <div className="title">
        <h2>Resume</h2>
      </div>

      <div className="resume-container">

        <div className="resume-card">
          <FaFilePdf className="resume-icon" />
          <h3>Harsith G — Resume</h3>
          <p>
            B.Tech Student in Artificial Intelligence & Data Science<br />
            Dhanalakshmi Srinivasan University · GPA 8.0/10
          </p>
          <a
            href="/Portfolio11/Harsith_Resume.pdf"
            download="Harsith_G_Resume.pdf"
            className="download-btn"
          >
            <FaDownload /> Download Resume
          </a>
        </div>

      </div>

    </div>
  );
}

export default Resume;
