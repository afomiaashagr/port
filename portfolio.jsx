export default function Portfolio() {
  return (
    <div style={containerStyle}>
      {/* Navbar */}
      <nav style={navStyle}>
        <h2 style={{ margin: 0 }}>Afomia Ashagr</h2>
        <div>
          <a href="#about" style={navLink}>About</a>
          <a href="#skills" style={navLink}>Skills</a>
          <a href="#projects" style={navLink}>Projects</a>
          <a href="#contact" style={navButton}>Contact</a>
        </div>
      </nav>

      {/* Header */}
      <section style={headerStyle}>
        <h1 style={headerTitle}>Afomia Ashagr</h1>
        <p style={headerSubtitle}>
          Aspiring  software Engineer • Education Innovator • Self-Taught Developer
        </p>
      </section>

      {/* About */}
      <section id="about" style={sectionStyle}>
        <h2 style={titleStyle}>About Me</h2>
        <p style={textStyle}>
          I build systems for students who don’t have connections. As a self-taught developer,
          I focus on creating technology that opens access to education and opportunity.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" style={sectionStyle}>
        <h2 style={titleStyle}>Skills</h2>
        <div style={gridStyle}>
          <span style={badge}>HTML</span>
          <span style={badge}>CSS</span>
          <span style={badge}>JavaScript</span>
          <span style={badge}>GitHub</span>
          <span style={badge}>Problem Solving</span>
          <span style={badge}>Cybersecurity</span>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" style={sectionStyle}>
        <h2 style={titleStyle}>Projects</h2>

        <div style={cardStyle}>
          <h3>Etege Menen School Website</h3>
          <p style={textStyle}>
            Built a platform to help students access opportunities without needing connections.
          </p>
          <a href="https://github.com/afomiaashagr/etege-menen-school" target="_blank" style={linkStyle}>
            View Project →
          </a>
        </div>

        <div style={cardStyle}>
          <h3>Education Platform (In Progress)</h3>
          <p style={textStyle}>
            Developing a mobile app with AI guidance, focus tools, and opportunity discovery.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={sectionStyle}>
        <h2 style={titleStyle}>Contact</h2>
        <div style={cardStyle}>
          <p style={textStyle}><strong>Email:</strong> afomiaashagr21@gmail.com</p>
          <p style={textStyle}><strong>Phone:</strong> +251945677634</p>
          <a href="mailto:afomiaashagr21@gmail.com" style={linkStyle}>Send Email →</a>
        </div>
      </section>

      {/* Footer */}
      <footer style={footerStyle}>
        © {new Date().getFullYear()} Afomia Ashagr
      </footer>
    </div>
  );
}

// Styles
const containerStyle = {
  fontFamily: "Arial, sans-serif",
  background: "#f9fafb",
};

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 30px",
  background: "white",
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  position: "sticky",
  top: 0,
};

const navLink = {
  margin: "0 10px",
  textDecoration: "none",
  color: "#374151",
  fontWeight: "500",
};

const navButton = {
  marginLeft: "15px",
  padding: "8px 16px",
  background: "#111827",
  color: "white",
  borderRadius: "6px",
  textDecoration: "none",
};

const headerStyle = {
  textAlign: "center",
  padding: "80px 20px",
  background: "linear-gradient(to right, #111827, #1f2937)",
  color: "white",
};

const headerTitle = {
  fontSize: "42px",
  marginBottom: "10px",
};

const headerSubtitle = {
  fontSize: "18px",
  opacity: 0.8,
};

const sectionStyle = {
  maxWidth: "900px",
  margin: "50px auto",
  padding: "20px",
};

const titleStyle = {
  fontSize: "26px",
  marginBottom: "15px",
};

const textStyle = {
  color: "#374151",
  lineHeight: "1.6",
};

const gridStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: "10px",
};

const badge = {
  background: "#e5e7eb",
  padding: "8px 12px",
  borderRadius: "20px",
  fontSize: "14px",
};

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  marginTop: "20px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
};

const linkStyle = {
  color: "#2563eb",
  textDecoration: "none",
  fontWeight: "bold",
};

const footerStyle = {
  textAlign: "center",
  padding: "30px",
  color: "#6b7280",
};
