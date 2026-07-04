import React, { useState } from 'react';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { a, useTrail } from "@react-spring/web";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";

 interface experienceProps {
    experienceRef?: React.MutableRefObject<null>;
  }

const ExperienceSection: React.FC<experienceProps> = ({ experienceRef }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  // tracks which experience item is expanded; null means none
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

 

   const [springs, api] = useTrail(2, () => ({
      from: {
        y: 50,
        opacity: 0,
      },
      config: {
        tension: 200,
        friction: 28,
      },
    }));

  const experiences = [
    {
      title: "AI Data Curation & Computer Vision Associate",
      company: "Klatch Technologies",
      location: "Remote",
      period: "Feb 2026",
      description: "Contributed to the development of computer vision solutions by curating, annotating, and validating large-scale agricultural image datasets. Performed data preprocessing, quality assurance, and consistency checks to improve dataset reliability for supervised machine learning models while collaborating with the AI team to maintain high annotation standards.",
      skills: ["Computer Vision", "Data Curation", "Image Annotation", "Model Training"]
    },
    {
      title: "Software Developer Intern",
      company: "Unitech Labs",
      location: "Bengaluru, India",
      period: "Mar 2025",
      description: "Developed and maintained Python-based modules supporting machine learning workflows and backend data processing. Assisted in designing efficient data pipelines, automating repetitive tasks, and optimizing data transformation processes to improve overall application performance and support model development.",
      skills: ["Python", "Machine Learning", "Data Processing", "Pipelines"]
    },
    {
      title: "Web Development Associate",
      company: "InternPe",
      location: "Remote",
      period: "Jul 2024",
      description: "Designed and implemented responsive web interfaces using HTML, CSS, and JavaScript while contributing to frontend feature development. Focused on building reusable UI components, improving website responsiveness, enhancing user experience, and collaborating with the development team to deliver clean and maintainable code.",
      skills: ["HTML", "CSS", "JavaScript", "Responsive UI"]
    }
  ];

   useIntersectionObserver(experienceRef, () => {
    api.start({
      y: 0,
      opacity: 1,
    });
  });

  return (
    <div className="experience-section" id="experience" ref={experienceRef}>
      <div className="container">
        {/* Header */}
        <div className='experience-section-head'>
        <div className="header">
                         <h2 style={{fontSize:"1.75rem",fontWeight:"800",marginBottom:"20px"}}>Experience</h2>
        </div>
        <div>
                         <h4 className='years'>-<span className='years'> AI, ML, and web development </span><span className='years'> experience </span></h4>
</div></div>

        {/* Timeline */}
        <div className="timeline">
          <div className="timeline-line"></div>
          <div className="timeline-items">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="timeline-item"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className={`timeline-dot ${hoveredIndex === index ? 'timeline-dot-hovered' : ''}`}></div>
                <div className={`card ${hoveredIndex === index ? 'card-hovered' : ''}`}>
                  <div className="card-content">
                    <div className="card-header">
                      <div className="card-header-content">
                        <h3 className="card-title">
                          {exp.title}
                          <ChevronRight className={`card-title-icon ${hoveredIndex === index ? 'card-title-icon-hovered' : ''}`} />
                        </h3>
                        <p className="card-company">
                          {exp.company}
                        </p>
                      </div>
                    </div>
                    <div className="card-meta">
                      <div className="meta-item">
                        <Calendar className="meta-icon" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="meta-item">
                        <MapPin className="meta-icon" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <p className="card-description" id={`exp-desc-${index}`}>
                      {expandedIndex === index
                        ? exp.description
                        : exp.description.length > 200
                        ? `${exp.description.slice(0, 200)}...`
                        : exp.description}
                    </p>
                    {exp.description.length > 200 && (
                      <button
                        className="read-more-btn"
                        onClick={() =>
                          setExpandedIndex(expandedIndex === index ? null : index)
                        }
                        aria-expanded={expandedIndex === index}
                        aria-controls={`exp-desc-${index}`}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: '#0070f3',
                          cursor: 'pointer',
                          padding: 0,
                          marginTop: '0.5rem',
                        }}
                      >
                        {expandedIndex === index ? 'Show less' : 'Read more'}
                      </button>
                    )}
                    {/* <div className="card-skills">
                      {exp.skills.map((skill, i) => (
                        <span key={i} className="skill-tag">
                          {skill}
                        </span>
                      ))}
                    </div> */}
                  </div>
                  <div className={`card-accent ${hoveredIndex === index ? 'card-accent-visible' : ''}`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExperienceSection;
