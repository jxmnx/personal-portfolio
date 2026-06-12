fetch("http://localhost:5000/projects")
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById("project-list");

    data.forEach(project => {
      container.innerHTML += `
        <div class="project-card">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <a href="${project.link}" target="_blank">
            View Project →
          </a>
        </div>
      `;
    });
  })
  .catch(error => {
    console.error("Error:", error);
  });