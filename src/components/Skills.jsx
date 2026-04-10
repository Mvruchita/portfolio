const skills = [
  "HTML", "CSS", "Bootstrap", "JavaScript", "jQuery",
  "React", "Figma", "Photoshop", "CorelDRAW", "Canva"
];

const Skills = () => {
  return (
    <section id="skills" className="container py-5 text-center">

      <h2 className="fw-bold mb-4" data-aos="fade-up">
        My Skills
      </h2>

      <div className="row">

        {skills.map((skill, index) => (
          <div className="col-6 col-md-3 mb-4" key={index} data-aos="zoom-in">

            <div className="skill-card">
              <h6>{skill}</h6>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Skills;