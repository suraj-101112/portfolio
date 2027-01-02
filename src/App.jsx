import { useEffect, useRef } from "react";
import "./App.css";

const EMAIL = "surajsurvase.sknsits.it@gmail.com";
const GITHUB = "https://github.com/suraj-101112";
const LINKEDIN = "https://linkedin.com/in/suraj-survase-885213279";
const PHONE = "9960185484";

const projects = [
  { name: "B2B Inventory", text: "Web app for products, suppliers, orders, payments and reports.", tech: "Java, Spring Boot, React, MySQL", link: GITHUB + "/b2b-inventory-management" , demo: "https://b2b-inventory-web.vercel.app"},
  { name: "Lung Cancer Detection", text: "Group project that detects lung cancer using a CNN.", tech: "Python, TensorFlow, Flask" },
  { name: "Stock Trading Simulator", text: "Shows stock prices, calculates cost and checks balance before purchase.", tech: "Core Java" },
  { name: "Rule-Based Chatbot", text: "Replies to common inputs using string matching and conditions.", tech: "Core Java" },
];
const skills = [
  { name: "Java", text: "My main language for building logic and applications.", tags: "OOP, Exception Handling, Arrays, Strings" },
  { name: "SQL & Databases", text: "Learning to query, organise and work with structured data.", tags: "MySQL, JOINs, Subqueries, Normalization" },
  { name: "HTML & CSS", text: "Creating clean, responsive web pages.", tags: "HTML5, CSS3, Responsive" },
  { name: "JavaScript", text: "Adding interactions and behaviour to web pages.", tags: "ES basics, DOM, Events" },
  { name: "Spring Boot & React", text: "Used to build the web version of my inventory project.", tags: "REST APIs, JDBC, Maven, Git" },
];
const code = `public class Developer {
  String name = "Suraj";
  String role = "Java Full Stack";

  void buildFuture() {
    learn();
    solveProblems();
    keepBuilding();
  }
} // Ready to grow`;
export default function App() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const c = canvasRef.current, x = c.getContext("2d");
    const dots = Array.from({ length: 110 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 2.5 + 0.5, v: Math.random() * 0.0015 + 0.0004,
    }));
    let frame;
    const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
    const draw = () => {
      x.clearRect(0, 0, c.width, c.height);
      x.fillStyle = "#ff5a3c";
      x.shadowColor = "#ff2a2a";
      x.shadowBlur = 12;
      dots.forEach((d) => {
        d.y -= d.v;
        if (d.y < 0) d.y = 1;
        x.beginPath();
        x.arc(d.x * c.width, d.y * c.height, d.r, 0, Math.PI * 2);
        x.fill();
      });
      frame = requestAnimationFrame(draw);
    };
    resize();
    draw();
    window.addEventListener("resize", resize);

    const watcher = new IntersectionObserver(
      (items) => items.forEach((i) => i.isIntersecting && i.target.classList.add("show")),
      { threshold: 0.05 }
    );
    document.querySelectorAll(".reveal").forEach((el) => watcher.observe(el));

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      watcher.disconnect();
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} />
      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <header id="home">
        <div>
          <p className="tag">OPEN TO FRESHER OPPORTUNITIES</p>
          <p>Hello world, I’m</p>
          <h1>Suraj<br />Survase.</h1>
          <p className="typing">&gt;_ Java Full Stack Developer</p>
          <p className="intro">I build the logic behind applications. Passionate about Java, SQL, problem-solving and creating reliable software that makes a difference.</p>
          <a className="btn" href="#projects">Explore my work</a>
          <a className="btn" href="#contact">Contact me</a>
          <a className="btn" href="/Suraj-Survase-Resume.pdf" download>Download resume</a>
        </div>
        <div className="photo"><img src="/photo.jpg" alt="Suraj Survase" /></div>
      </header>

      <section id="about" className="reveal">
        <h2>MORE THAN CODE. A MINDSET TO BUILD.</h2>
        <p className="text">I’m Suraj, an Information Technology engineering student working towards becoming a Java Full Stack Developer. I enjoy understanding how applications work behind the scenes, writing logic, solving problems and learning by building.</p>
        <p className="text">My current focus is strengthening Java fundamentals and SQL. I’m looking for a fresher opportunity where I can contribute, learn from experienced developers and build real-world solutions.</p>
        <div className="grid">
          <div className="card"><h3>My focus</h3><p>Java, Spring Boot, MySQL and React</p></div>
          <div className="card"><h3>Education</h3><p>B.E. Information Technology, SKNSITS Lonavala (SPPU), 2023–2027</p></div>
          <div className="card"><h3>Internship</h3><p>Java Intern, CodeAlpha (one month)</p></div>
          <div className="card"><h3>Certificates</h3><p>Java Internship (CodeAlpha) and Full Stack Java Development</p></div>
          <div className="card"><h3>Location</h3><p>Open to opportunities Pan-India</p></div>
        </div>
        <pre>{code}</pre>
      </section>

      <section id="skills" className="reveal">
        <h2>MY DEVELOPER TOOLKIT</h2>
        <div className="grid">
          {skills.map((k) => <div className="card" key={k.name}><h3>{k.name}</h3><p>{k.text}</p><small>{k.tags}</small></div>)}
        </div>
        <p className="text">I keep learning, and update these skills as I gain practical experience.</p>
      </section>

      <section id="projects" className="reveal">
        <h2>SELECTED WORK</h2>
        <div className="stage">
          <div className="ring">
            {projects.map((p, i) => (
              <article key={p.name} style={{ "--turn": `${i * 90}deg` }}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <small>{p.tech}</small>
                {p.link && <a href={p.link}>View code</a>}
                {p.demo && <a href={p.demo}>Live demo</a>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="reveal">
        <h2>LET’S MAKE IT HAPPEN</h2>
        <p className="text">I’m ready to learn, contribute and take the next step in my Java developer career. Have an opportunity? Let’s connect.</p>
        <p>{EMAIL}<br />+91 {PHONE}</p>
        <a className="btn" href={`tel:+91${PHONE}`}>Call me</a>
        <a className="btn" href={`mailto:${EMAIL}`}>Email me</a>
        <a className="btn" href={GITHUB}>GitHub</a>
        {LINKEDIN && <a className="btn" href={LINKEDIN}>LinkedIn</a>}
      </section>
      <footer>Designed &amp; built by Suraj Survase</footer>
    </>
  );
}
