const About = () => {
  return (
    <section id="about" className="container py-5">

      <div className="row align-items-center">

        <div className="col-md-12" data-aos="zoom-in">

          <h2 className="fw-bold mb-3">About Me</h2>

          {/* 🔥 Brief Intro */}
          <p className="text-muted">
            Frontend Web Developer with 4+ years of experience in building responsive, user-friendly, and scalable web applications using HTML, CSS, JavaScript, Bootstrap, and jQuery. 
            Skilled in UI development, performance optimization, and cross-browser compatibility. Experienced in transforming Figma designs into fully functional web interfaces with clean and maintainable code.
          </p>

          <p className="text-muted">
            Currently enhancing my expertise in React JS by working on real-time projects and focusing on component-based architecture, state management, and modern frontend development practices.
          </p>

          <p className="text-muted">
            I enjoy converting designs into real-world applications and
            improving user experience with clean and efficient code.
            Additionally, I have experience using graphic design tools such as Photoshop, CorelDRAW, and Canva to create basic web creatives like banners, posts, and flyers.
          </p>

          {/* HIGHLIGHTS */}
          <ul className="about-list mt-4">
            <li>✔ Responsive Web Design (Mobile-first)</li>
            <li>✔ React JS & Component-based Architecture</li>
            <li>✔ UI/UX Design using Figma</li>
            <li>✔ Cross-browser Compatibility</li>
          </ul>

        </div>

      </div>

    </section>
  );
};

export default About;
