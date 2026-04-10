import { useState } from "react";
import project1 from "../assets/images/project1.png";
import project2 from "../assets/images/project2.jpeg";
import project3 from "../assets/images/project3.png";
import project4 from "../assets/images/project4.png";
import ProjectModal from "./ProjectModal";

const projects = [
  {
    title: "TrukMitra Website",
    shortDesc: "Developed responsive UI using HTML, CSS, Bootstrap, and JavaScript. Improved layout structure and user experience across devices.",
    fullDesc: "Worked on TrukMitra website to design and develop responsive web pages using HTML, CSS, Bootstrap, and JavaScript. Improved UI structure, navigation, and mobile responsiveness. Ensured cross-browser compatibility and optimized performance.",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    img: project1,
    live: "https://trukmitra.com",
  },
  {
    title: "Admin Dashboard",
    shortDesc: "Built a React-based admin panel for managing users and services. Focused on reusable components and clean UI design.",
    fullDesc: "Built an admin dashboard using React for managing users and services. Focused on reusable components, clean UI design, and efficient data handling.",
    tech: ["React", "Bootstrap", "JavaScript"],
    img: project2,
    live: "https://www.trukmitra.com/admin/dashboard",
  },
  {
    title: "Pet Care Website",
    shortDesc: "Designed a responsive WordPress website for pet services. Ensured user-friendly navigation and clean layout structure.",
    fullDesc: "Designed and customized a WordPress website for pet care services including grooming and clinics. Ensured clean layout, responsiveness, and user-friendly navigation.",
    tech: ["WordPress", "UI Design", "Javascript", "Jquery"],
    img: project3,
    live: "https://www.themeshopy.com/advance-pet-care-pro/",
  },
  {
    title: "Regional Grand Lodge Website",
    shortDesc: "Created a professional website with structured layout and readability. Enhanced overall user experience and UI consistency.",
    fullDesc: "Developed a professional website with structured layout and improved readability. Focused on UI consistency and better user experience.",
    tech: ["HTML", "CSS", "Bootstrap"],
    img: project4,
    live: "https://www.rglwi.org",
  },
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="container py-5">

      <h2 className="text-center fw-bold mb-5" data-aos="fade-up">
        My Projects
      </h2>

      <div className="row">

        {projects.map((project, index) => (
          <div className="col-md-6 col-lg-3 mb-4" key={index} data-aos="zoom-in">

            <div 
              className="project-card-new"
              onClick={() => setSelectedProject(project)}
              style={{ cursor: "pointer" }}
            >

              <img src={project.img} alt="project" className="project-img-new" />

              <div className="p-3">
                <h6 className="fw-bold">{project.title}</h6>
                <p className="small-text">{project.shortDesc}</p>

                <div>
                  {project.tech.map((t, i) => (
                    <span key={i} className="tech-badge">
                      {t}
                    </span>
                  ))}
                </div>

              </div>

            </div>

          </div>
        ))}

      </div>

      {/* MODAL */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

    </section>
  );
};

export default Projects;