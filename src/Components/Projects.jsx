
function Projects() {
  const projects = [
    {
      name: "Personal Portfolio",
      description: "A professional website showcasing my skills and experience.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
      tech: "React, CSS, JavaScript"
    },
    {
      name: "Calculator App",
      description: "A calculator for performing mathematical operations.",
      image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=600",
      tech: "HTML, CSS, JavaScript"
    },
    {
      name: "Student Management System",
      description: "An application for managing student information.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
      tech: "React, JavaScript"
    },
    {
      name: "Todo List App",
      description: "An application for organizing daily tasks.",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600",
      tech: "HTML, CSS, JavaScript"
    },
    {
      name: "Weather Dashboard",
      description: "A dashboard for displaying weather information.",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600",
      tech: "React, API, CSS"
    },
    {
      name: "E-commerce Website",
      description: "An online shopping website interface.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600",
      tech: "HTML, CSS, JavaScript"
    },
    {
      name: "Blog Website",
      description: "A website for sharing articles and ideas.",
      image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600",
      tech: "React, CSS"
    },
    {
      name: "Online Learning Platform",
      description: "A platform for accessing online learning materials.",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600",
      tech: "React, CSS, JavaScript"
    },
    {
      name: "Login & Signup System",
      description: "A user authentication interface.",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600",
      tech: "HTML, CSS, JavaScript"
    },
    {
      name: "Business Landing Page",
      description: "A modern website for presenting a business.",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600",
      tech: "HTML, CSS, JavaScript"
    }
  ];

  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>
      <p>Explore my software development projects.</p>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img
              src={project.image}
              alt={project.name}
            />

            <div className="project-content">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <span>{project.tech}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;

