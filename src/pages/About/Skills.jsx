import "./Skills.css";

import {
  FaPython,
  FaDatabase,
  FaFileExcel,
  FaChartBar,
  FaGithub,
  FaTable,
} from "react-icons/fa";

import {
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiMysql,
  SiJupyter,
  SiPlotly,
} from "react-icons/si";

function Skills() {
  return (
    <div className="skills">
      <div className="skills-slider">
        <div className="skills-track">

          <FaPython />
          <SiPandas />
          <SiNumpy />
          <SiMysql />
          <FaDatabase />
          <FaFileExcel />
          <FaChartBar />
          <SiScikitlearn />
          <SiJupyter />
          <SiPlotly />
          <FaTable />
          <FaGithub />

          <FaPython />
          <SiPandas />
          <SiNumpy />
          <SiMysql />
          <FaDatabase />
          <FaFileExcel />
          <FaChartBar />
          <SiScikitlearn />
          <SiJupyter />
          <SiPlotly />
          <FaTable />
          <FaGithub />

        </div>
      </div>
    </div>
  );
}

export default Skills;
