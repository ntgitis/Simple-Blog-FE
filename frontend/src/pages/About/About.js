import './About.css';

function About() {
  return (
    <div className="about-container">
      <h2>About This App</h2>
      <div className="about-content">
        <p>
          This is a fullstack blog application built with <strong>React</strong> and{' '}
          <strong>Node.js</strong>.
        </p>
        <h3>Technology Stack</h3>
        <ul>
          <li><strong>Frontend:</strong> React 18, React Router v6, React Hook Form</li>
          <li><strong>Backend:</strong> Node.js, Express.js, CORS</li>
          <li><strong>Styling:</strong> CSS3</li>
        </ul>
        
      </div>
    </div>
  );
}

export default About;
