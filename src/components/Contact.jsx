const Contact = () => {
  return (
    <section id="contact" className="py-5 contact-section">

      <div className="container text-center">

        <h2 className="fw-bold mb-5" data-aos="fade-up">
          Get In Touch
        </h2>

        <div className="row">

          {/* Email */}
          <div className="col-md-4 mb-4" data-aos="zoom-in">
            <div className="contact-card">
              <h5>📧 Email</h5>
              <p>vruchita.049@gmail.com</p>
              <a href="mailto:vruchita.049@gmail.com">Send Mail</a>
            </div>
          </div>

          {/* Phone */}
          <div className="col-md-4 mb-4" data-aos="zoom-in">
            <div className="contact-card">
              <h5>📞 Phone</h5>
              <p>+91 8421014914</p>
              <a href="tel:+918421014914">Call Now</a>
            </div>
          </div>

          {/* LinkedIn */}
          <div className="col-md-4 mb-4" data-aos="zoom-in">
            <div className="contact-card">
              <h5>💼 LinkedIn</h5>
              <p>Connect with me</p>
              <a href="https://www.linkedin.com/in/vruchita-meshram-833612211?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank">View Profile</a>
            </div>
          </div>

          {/* GitHub */}
          {/* <div className="col-md-3 mb-4" data-aos="zoom-in">
            <div className="contact-card">
              <h5>💻 GitHub</h5>
              <p>Check my work</p>
              <a href="#" target="_blank">View Projects</a>
            </div>
          </div> */}

        </div>

      </div>

    </section>
  );
};

export default Contact;