
import heroImage from "../assets/IMG_20251031_104447_305.jpg";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">
        <h1>Hi, I'm Niyonkuru Roger</h1>

        <h2>Software Developer</h2>

        <p>
          I am passionate about building modern websites
          and learning new technologies.
        </p>

        <a href="#projects" className="hero-btn">
          View My Projects
        </a>

        <a
          href="/Roger-CV.pdf"
          download="Roger-Niyonkuru-CV.pdf"
          className="cv-button"
        >
          Download My CV
        </a>
      </div>

      <div className="hero-image-container">
        <img
          src={heroImage}
          alt="Niyonkuru Roger"
          className="hero-image"
        />
      </div>

    </section>
  );
}

export default Hero;






