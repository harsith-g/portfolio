import { useState } from "react";
import "./About.css";
import Skills from "./Skills";

function About() {
  const [flip, setFlip] = useState(false);

  return (
    <div className="about" id="about">

      <div className="title">
        <h2>About Me</h2>
      </div>

      <div className="content">

        <div className="photo-card" onClick={() => setFlip(!flip)}>
          <div className={flip ? "photo-inner flip" : "photo-inner"}>
            <div className="photo-front">
              <img src="img3.png" alt="Harsith G" />
            </div>
            <div className="photo-back">
              <img src="img4.png" alt="Harsith G" />
            </div>
          </div>
        </div>

        <div className="text-about">
          <p>
            I am Harsith G, a B.Tech student in Artificial Intelligence and Data Science
            with a strong interest in data analysis and problem-solving. I work with tools
            like Python, SQL, and Power BI to analyze datasets and extract useful insights.
          </p>
          <br />
          <p>
            I focus on understanding data patterns, building visualizations, and applying
            basic machine learning techniques. I am continuously improving my skills by
            working on real-world projects.
          </p>
          <br />
          <p>
            My objective is to become a data analyst who can help organizations make
            informed decisions using data.
          </p>
        </div>

      </div>

      <Skills />

    </div>
  );
}

export default About;
