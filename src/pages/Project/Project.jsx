import "./Project.css";

import img1 from "../../assets/images/Cleveroad.jpg";
import img2 from "../../assets/images/Weather Forecast Dashboard.jpg";
import img3 from "../../assets/images/Task manager app.jpg";

const projects = [
  {
    title: "Sales Performance Dashboard",
    img: img1,
    desc: "Analyzed 12 months of retail sales data to identify top-performing products and regional trends. Built an interactive Power BI dashboard with KPIs, filters, and drill-down views. Built with Claude AI.",
    skills: ["Python", "Pandas", "Power BI", "Excel"],
    github: "https://github.com/harsith-g",
  },
  {
    title: "Customer Churn Prediction",
    img: img2,
    desc: "Used machine learning to predict customer churn for a telecom dataset. Performed EDA, feature engineering, and trained a classification model achieving 84% accuracy. Built with Claude AI.",
    skills: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    github: "https://github.com/harsith-g",
  },
  {
    title: "SQL Sales Analytics",
    img: img3,
    desc: "Wrote complex SQL queries to extract revenue trends, customer segments, and product performance from a relational database. Summarized findings in a clean Excel report. Built with Claude AI.",
    skills: ["SQL", "MySQL", "Excel", "Data Analysis"],
    github: "https://github.com/harsith-g",
  }
];

export default function Project() {
  return (
    <section className="project reveal" id="project">

      <div className="title">
        <h2>Project</h2>
      </div>

      <div className="projects-container">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <img src={project.img} alt={project.title} />

            <h3>{project.title}</h3>

            <p>{project.desc}</p>

            <div className="skills">
              {project.skills.map((skill, i) => (
                <a href="#" key={i}>{skill}</a>
              ))}
            </div>

            <div className="btns">
              <a href={project.github} target="_blank" rel="noreferrer" className="btn">
                <i className="fab fa-github"></i> GitHub
              </a>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}
