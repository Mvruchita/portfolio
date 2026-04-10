const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="custom-modal" onClick={onClose}>

      <div className="modal-box" onClick={(e) => e.stopPropagation()}>

        {/* Close */}
        <span className="close-btn" onClick={onClose}>✖</span>

        <div className="row">

          {/* Image */}
          <div className="col-md-6">
            <img src={project.img} alt="project" className="modal-img" />
          </div>

          {/* Content */}
          <div className="col-md-6 d-flex flex-column justify-content-center">

            <h4 className="fw-bold">{project.title}</h4>

            {/* Full Description */}
            <p className="modal-text">{project.fullDesc}</p>

            {/* Tech */}
            <div className="mb-3">
              {project.tech.map((t, i) => (
                <span key={i} className="tech-badge">{t}</span>
              ))}
            </div>

            {/* Button */}
            <a href={project.live} target="_blank" className="btn btn-primary">
              Live Demo
            </a>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ProjectModal;