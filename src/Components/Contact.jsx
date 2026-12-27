
function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      <p>Let's connect and work together!</p>

      <div className="contact-container">

        <a
          href="mailto:niyonkururoger93@gmail.com"
          className="contact-card"
        >
          <h3>📧 Email</h3>
          <p>niyonkururoger93@gmail.com</p>
          <span>Send Me an Email</span>
        </a>

        <a
          href="tel:+250791310742"
          className="contact-card"
        >
          <h3>📞 Phone</h3>
          <p>+250 791 310 742</p>
          <span>Call Me</span>
        </a>

        <a
          href="https://wa.me/250791310742"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <h3>💬 WhatsApp</h3>
          <p>+250 791 310 742</p>
          <span>Chat With Me</span>
        </a>

        <a
          href="https://github.com/Roger2002-start"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <h3>💻 GitHub</h3>
          <p>Roger2002-start</p>
          <span>View My GitHub</span>
        </a>

        <a
          href="https://www.facebook.com/search/top?q=Rogers%20Key%20Oblack"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <h3>📘 Facebook</h3>
          <p>Rogers Key Oblack</p>
          <span>Find Me on Facebook</span>
        </a>

      </div>
    </section>
  );
}

export default Contact;
