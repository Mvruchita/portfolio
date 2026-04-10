import resume from "../assets/Resume.pdf";

const Hero = () => {
  return (
    <section 
      className="text-center text-white"
      style={{
        background: "linear-gradient(135deg, #1e3a8a, #9333ea)",
        padding: "100px 20px"
      }}
    >
      <h1 data-aos="fade-down" className="display-4 fw-bold">
        Hi, I'm Vruchita Meshram
      </h1>

      <p data-aos="fade-up" className="lead mt-3">
        Frontend Web Developer | UI Developer | React Developer | UI/UX Developer | Web Designer
      </p>

      <p data-aos="fade-up">
        4+ Years Experience | Frontend Web Developer
      </p>

      <div className="mt-4">
        <a href="#projects" className="btn btn-light me-3">View Projects</a>
        <a href={resume} download className="btn btn-outline-light">Download Resume</a>
      </div>
    </section>
  );
};

export default Hero;