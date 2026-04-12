const Internship = () => {
  return (
    <section id="internship" className="container py-5">

      <h2 className="text-center mb-5" data-aos="fade-up">
        Internship Experience
      </h2>

      <div className="timeline">

        <div className="timeline-item" data-aos="fade-bottom">
          <div className="card p-4 shadow-lg border-0">
            <h5 className="fw-bold text-success">
              Web Designer Intern – Arena ITech Pvt. Ltd
            </h5>
            <p className="text-muted">Sep 2020 – Aug 2021</p>

            <ul>
              <li>Designed responsive website layouts using HTML, CSS, Bootstrap</li>
              <li>Worked on real-time client projects under senior guidance</li>
              <li>Performed UI changes and layout adjustments</li>
              <li>Ensured cross-browser compatibility and testing</li>
            </ul>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Internship;