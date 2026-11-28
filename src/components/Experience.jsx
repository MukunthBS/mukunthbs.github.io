import React from "react";
import "../styles/Experience.css";

const jobs = [
  {
    org: "NERD Lab, University of Utah",
    role: "Lab Staff Member, previously Graduate Research Engineer",
    dates: "Oct 2024 to Present",
    place: "Salt Lake City, UT",
    summary:
      "Building an AR reach-and-grasp simulation for Meta Quest and the REDCap data system behind an FDA-regulated stroke rehabilitation study. Before that, built a MATLAB tool that replaced per-participant EMG scripts, and analyzed EMG and motion capture data for a manuscript.",
    tech: ["Unity", "REDCap", "MATLAB"],
  },
  {
    org: "IIT Madras",
    role: "Research Intern, Centre of Excellence for Road Safety",
    dates: "Dec 2022 to Jun 2023",
    place: "Chennai, India",
    summary:
      "Trained YOLOv7 and MobileNetV3 models for real-time traffic detection, added OCR pipelines for reading scene text, and mapped Indian road networks in an interactive Leaflet.js tool.",
    tech: ["PyTorch", "YOLOv7", "Leaflet.js"],
  },
  {
    org: "UNICEF",
    role: "Multimedia Intern, DHR in Emergencies",
    dates: "Jun 2022 to Aug 2022",
    place: "Remote, New York",
    summary:
      "Produced campaigns and promotional assets that doubled enrollment on the Frontlines platform, and redesigned the team's SharePoint for easier access to information.",
    tech: ["Photoshop", "Premiere Pro"],
  },
  {
    org: "Samsung R&D Institute India",
    role: "Project Intern",
    dates: "Nov 2021 to May 2022",
    place: "Bangalore, India",
    summary:
      "Built a Java memory-monitoring library for Android developers, packaged as a portable JAR, and a Python tool for visualizing app performance metrics.",
    tech: ["Java", "Python", "Tkinter"],
  },
];

// Same anatomy as a project (lead name, italic subtitle, body summary, small
// tags), with dates and place in the shared left column.
const Experience = () => {
  return (
    <ol className="jobs">
      {jobs.map((job) => (
        <li key={job.org} className="job">
          <div className="job-when">
            <span className="job-dates">{job.dates}</span>
            <span className="job-place">{job.place}</span>
          </div>
          <div className="job-body">
            <h3 className="job-org">{job.org}</h3>
            <p className="job-role">{job.role}</p>
            <p className="job-summary">{job.summary}</p>
            <div className="job-tech">
              {job.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
};

export default Experience;
