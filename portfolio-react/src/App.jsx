import "./App.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Palivela Sai Monika</h2>

        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#certifications">Certifications</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-left">
          <img
            src="/profile.jpeg"
            alt="Palivela Sai Monika"
            className="profile-pic"
          />
        </div>

        <div className="hero-right">

          <p className="intro">
            HELLO, I'M
          </p>

          <h1>Palivela Sai Monika</h1>

          <h2>
            Full Stack Developer | AI & ML Student
          </h2>

          <p>
            Final-year Computer Science student specializing in
            Artificial Intelligence and Machine Learning.
            Passionate about building scalable web applications,
            machine learning solutions, and solving real-world
            problems through technology.
          </p>

          <div className="hero-buttons">

            

           
            <div className="hero-buttons">

  <a href="/Monika_Resume.pdf" target="_blank" rel="noreferrer">
    Resume
  </a>

  <a href="https://github.com/monika-1306" target="_blank" rel="noreferrer">
    GitHub
  </a>

  <a href="https://linkedin.com/in/monika-palivela-336a282b5" target="_blank" rel="noreferrer">
    LinkedIn
  </a>

</div>

<div className="social-icons">
  <a
    href="https://github.com/monika-1306"
    target="_blank"
    rel="noreferrer"
  >
    <FaGithub />
  </a>

  <a
    href="https://linkedin.com/in/monika-palivela-336a282b5"
    target="_blank"
    rel="noreferrer"
  >
    <FaLinkedin />
  </a>

  <a href="mailto:palivelamonika@gmail.com">
    <FaEnvelope />
  </a>
</div>

          </div>

        </div>

      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          Final-year B.Tech student in Computer Science and
          Engineering (AI & ML) at Anil Neerukonda Institute of
          Technology and Sciences. Skilled in Java, Python,
          JavaScript, React.js, SQL, Machine Learning, NLP,
          and Full Stack Development.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills-grid">
          <span>Java</span>
          <span>Python</span>
          <span>JavaScript</span>
          <span>React.js</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>MySQL</span>
          <span>Machine Learning</span>
          <span>NLP</span>
          <span>Git</span>
          <span>GitHub</span>
          <span>Postman</span>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="card">
          <h3>AI-Powered Resume Builder</h3>
          <p>
            Web application for creating and managing professional resumes.
          </p>
        </div>

        <div className="card">
          <h3>Certificate Verification System</h3>
          <p>
            Platform for secure certificate issuance and verification.
          </p>
        </div>

        <div className="card">
          <h3>Financial Management System</h3>
          <p>
            Application for budgeting, expense tracking and reporting.
          </p>
        </div>

        <div className="card">
          <h3>Fraudulent Job Detection System</h3>
          <p>
            Machine learning system for identifying fake job postings.
          </p>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="section">
        <h2>Experience</h2>

        <div className="card">
          <h3>Machine Learning Intern – MSME360</h3>
          <p>Working on ML and data analytics projects.</p>
        </div>

        <div className="card">
          <h3>AI-Based Python & Web Development Intern – EduMoon</h3>
          <p>Developed Python applications and web solutions.</p>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="section">
        <h2>Certifications</h2>

        <ul>
          <li>Oracle Cloud Infrastructure – AI Foundations Associate</li>
          <li>Cisco Networking Academy – Network Addressing & Troubleshooting</li>
          <li>NPTEL – Industry 4.0 and IIoT</li>
          <li>Cisco NetAcad – Network Defense</li>
          <li>Infosys Springboard – Pragati Path to Future</li>
        </ul>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact</h2>

        <p>Email: palivelamonika@gmail.com</p>
        <p>Phone: +91 8309994664</p>
        <p>Location: Visakhapatnam, India</p>
      </section>
    </>
  );
}

export default App;