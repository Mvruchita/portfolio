const Experience = () => {
  return (
    <section id="experience" className="container py-5">

      <h2 className="text-center mb-5" data-aos="fade-up">
        Experience
      </h2>

      <div className="timeline">

        {/* Item 1 */}
        <div className="timeline-item" data-aos="fade-up">
          <div className="card p-4 shadow-lg border-0">
            <h5 className="fw-bold text-primary">
              UI/UX Developer – Truk Mitra Pvt. Ltd
            </h5>
            <p className="text-muted">Jul 2025 – Feb 2026</p>
            <ul>
              <li>Developed responsive and mobile-friendly websites using HTML, CSS, Bootstrap, and JavaScript</li>
              <li>Designed modern UI screens and prototypes using Figma</li>
              <li>Optimized website performance and loading speed</li>
               <li>Assisted in graphic design using tools like Photoshop, CoralDraw and Canva</li>
            </ul>
          </div>
        </div>

        {/* Item 2 - Freelance */}
        <div className="timeline-item" data-aos="fade-up">
          <div className="card p-4 shadow-lg border-0">
            <h5 className="fw-bold text-primary">
              Freelance UI Developer
            </h5>
            <p className="text-muted">2024 – 2025</p>
            <ul>
              <li>Developed responsive web UI for multiple clients using HTML, CSS, Bootstrap</li>
              <li>Optimized website performance and ensured mobile responsiveness</li>
            </ul>
          </div>
        </div>

        {/* Item 2 */}
        <div className="timeline-item" data-aos="fade-up">
          <div className="card p-4 shadow-lg border-0">
            <h5 className="fw-bold text-primary">
              Frontend Developer – Shah Overseas
            </h5>
            <p className="text-muted">Jul 2023 – Apr 2024</p>
            <ul>
              <li>Built responsive web pages using HTML, CSS, Bootstrap, and JavaScript</li>
              <li>Fixed UI bugs and improved existing design components</li>
              <li>Worked on cross-browser compatibility and device responsiveness</li>
            </ul>
          </div>
        </div>

        {/* Item 3 */}
        <div className="timeline-item" data-aos="fade-up">
          <div className="card p-4 shadow-lg border-0">
            <h5 className="fw-bold text-primary">
              Frontend Developer – Vowel Web
            </h5>
            <p className="text-muted">Oct 2022 – May 2023</p>
            <ul>
              <li>Developed frontend layouts and reusable UI components</li>
              <li>Worked with JavaScript and jQuery for dynamic functionality</li>
              <li>Improved website performance and page load speed</li>
              <li>Ensured responsive design across mobile, tablet, and desktop</li>
            </ul>
          </div>
        </div>

        {/* Item 4 */}
        <div className="timeline-item" data-aos="fade-up">
          <div className="card p-4 shadow-lg border-0">
            <h5 className="fw-bold text-primary">
              Web Designer – Promarc Software Pvt. Ltd
            </h5>
            <p className="text-muted">Aug 2021 – Jun 2022</p>
            <ul>
              <li>Designed and developed website layouts using HTML, CSS, Bootstrap, and JavaScript</li>
              <li>Created visually appealing UI designs aligned with client requirements</li>
              <li>Worked on responsive design and mobile-first approach</li>
              <li>Modified and improved existing website designs</li>
              <li>Assisted in graphic design using tools like Photoshop</li>
            </ul>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Experience;