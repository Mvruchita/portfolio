const Experience = () => {
  return (
    <section id="experience" className="container py-5">

      <h2 className="text-center mb-5" data-aos="fade-up">
        Experience
      </h2>

      <div className="timeline">

        {/* Item 1 */}
        <div className="timeline-item" data-aos="fade-right">
          <div className="card p-4 shadow-lg border-0">
            <h5 className="fw-bold text-primary">
              UI/UX Developer – Truk Mitra Pvt. Ltd
            </h5>
            <p className="text-muted">Jul 2025 – Feb 2026</p>
            <ul>
              <li>Developed responsive websites using HTML, CSS, Bootstrap</li>
              <li>Designed UI screens in Figma</li>
            </ul>
          </div>
        </div>

        {/* Item 2 */}
        <div className="timeline-item" data-aos="fade-left">
          <div className="card p-4 shadow-lg border-0">
            <h5 className="fw-bold text-primary">
              Frontend Developer – Shah Overseas
            </h5>
            <p className="text-muted">Jul 2023 – Apr 2024</p>
            <ul>
              <li>Built responsive websites and improved UI consistency</li>
              <li>Worked on cross-browser compatibility</li>
            </ul>
          </div>
        </div>

        {/* Item 3 */}
        <div className="timeline-item" data-aos="fade-right">
          <div className="card p-4 shadow-lg border-0">
            <h5 className="fw-bold text-primary">
              Frontend Developer – Vowel Web
            </h5>
            <p className="text-muted">Oct 2022 – May 2023</p>
            <ul>
              <li>Developed frontend layouts and fixed UI issues</li>
              <li>Improved page structure and performance</li>
            </ul>
          </div>
        </div>

        {/* Item 4 */}
        <div className="timeline-item" data-aos="fade-left">
          <div className="card p-4 shadow-lg border-0">
            <h5 className="fw-bold text-primary">
              Web Designer – Promarc Software Pvt. Ltd
            </h5>
            <p className="text-muted">Aug 2021 – Jun 2022</p>
            <ul>
              <li>Designed website layouts using Bootstrap & JavaScript</li>
            </ul>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Experience;