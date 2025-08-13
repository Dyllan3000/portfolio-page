// Update this once you have your GitHub profile link:
document.getElementById("githubLink").href = "https://github.com/your-username";

// Portfolio projects
const projects = [
  {
    title: "Men’s Mental Health Generator",
    description:
      "Full-stack app that suggests curated resources and saves personal picks. Auth + Firestore.",
    tech: ["React", "Firebase Auth", "Firestore", "Node.js"],
    links: { code: "#", live: "#" }
  },
  {
    title: "Stretch-Rx",
    description:
      "Injury recovery site with categorized routines and responsive design; planning user plans.",
    tech: ["HTML", "CSS", "JavaScript"],
    links: { code: "#", live: "#" }
  },
  {
    title: "Percepta",
    description:
      "Prototype to summarize long articles and extract key insights for faster studying.",
    tech: ["Python", "Flask", "OpenAI API"],
    links: { code: "#", live: "#" }
  },
  {
    title: "Bedbug Incident Dashboard",
    description:
      "Realtime dashboard for reports across the U.S. with serverless updates.",
    tech: ["React", "Firebase", "Cloud Functions"],
    links: { code: "#", live: "#" }
  },
  {
    title: "Portfolio Website",
    description:
      "This site—accessible, fast, and mobile-first with vanilla JS and CSS Grid.",
    tech: ["HTML", "CSS", "JavaScript"],
    links: { code: "#", live: "#" }
  }
];

function tagList(tech) {
  return tech.map(t => `<span class="pill">${t}</span>`).join("");
}

function projectCard(p) {
  return `
    <article class="project-card card">
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="pill-list">${tagList(p.tech)}</div>
      <div class="actions">
        ${p.links.live ? `<a class="btn btn-sm" target="_blank" rel="noopener" href="${p.links.live}">Live</a>` : ""}
        ${p.links.code ? `<a class="btn btn-sm btn-ghost" target="_blank" rel="noopener" href="${p.links.code}">Code</a>` : ""}
      </div>
    </article>
  `;
}

function displayProjects() {
  const container = document.getElementById("project-list");
  container.innerHTML = projects.map(projectCard).join("");
}

window.addEventListener("load", displayProjects);

// Mobile nav toggle
document.querySelector(".nav-toggle").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});
