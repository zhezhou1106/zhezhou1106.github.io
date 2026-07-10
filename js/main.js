const ICONS = {
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>`,
  scholar: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"/></svg>`,
};

function renderNav() {
  const navList = document.getElementById("nav-list");
  navList.innerHTML = SITE_DATA.nav
    .map(({ id, label }) => `<li><a href="#${id}">${label}</a></li>`)
    .join("");
}

function renderContact() {
  const container = document.getElementById("contact-links");
  container.innerHTML = SITE_DATA.contact
    .map(({ label, url, icon }) => {
      const svg = ICONS[icon] || "";
      return `<a href="${url}" target="_blank" rel="noopener noreferrer">${svg}${label}</a>`;
    })
    .join("");
}

function renderAbout() {
  const container = document.getElementById("about-content");
  container.innerHTML = SITE_DATA.about.map((p) => `<p>${p}</p>`).join("");
}

function renderInterests() {
  const list = document.getElementById("interests-list");
  list.innerHTML = SITE_DATA.researchInterests
    .map((interest) => `<li>${interest}</li>`)
    .join("");
}

function renderPublications() {
  const container = document.getElementById("publications-list");
  if (!SITE_DATA.publications.length) {
    container.innerHTML = `<p class="entry-note">No publications yet.</p>`;
    return;
  }

  container.innerHTML = SITE_DATA.publications
    .map((pub) => {
      const links = pub.links
        ?.map(
          (l) =>
            `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`
        )
        .join("") || "";

      return `
        <article class="entry">
          <h3 class="entry-title">${pub.title}</h3>
          <p class="entry-meta">${pub.authors}</p>
          <p class="entry-meta">
            <span class="entry-venue">${pub.venue}</span>
            ${pub.year}
          </p>
          ${pub.note ? `<p class="entry-note">${pub.note}</p>` : ""}
          ${links ? `<div class="entry-links">${links}</div>` : ""}
        </article>
      `;
    })
    .join("");
}

function renderProjects() {
  const container = document.getElementById("projects-list");
  container.innerHTML = SITE_DATA.projects
    .map((proj) => {
      const links = proj.links
        ?.map(
          (l) =>
            `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`
        )
        .join("") || "";

      return `
        <article class="entry">
          <h3 class="entry-title">${proj.title}</h3>
          <p class="entry-description">${proj.description}</p>
          ${links ? `<div class="entry-links">${links}</div>` : ""}
        </article>
      `;
    })
    .join("");
}

function renderEducation() {
  const container = document.getElementById("education-list");
  container.innerHTML = SITE_DATA.education
    .map(
      (edu) => `
        <article class="entry">
          <h3 class="entry-title">${edu.degree}</h3>
          <p class="entry-meta">${edu.institution} · ${edu.period}</p>
          ${edu.details ? `<p class="entry-description">${edu.details}</p>` : ""}
        </article>
      `
    )
    .join("");
}

function setupScrollSpy() {
  const sections = SITE_DATA.nav.map(({ id }) => document.getElementById(id));
  const navLinks = document.querySelectorAll(".nav a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        }
      });
    },
    { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

function init() {
  document.title = SITE_DATA.profile.name;
  document.getElementById("last-updated").textContent =
    SITE_DATA.profile.lastUpdated;

  renderNav();
  renderContact();
  renderAbout();
  renderInterests();
  renderPublications();
  renderProjects();
  renderEducation();
  setupScrollSpy();
}

document.addEventListener("DOMContentLoaded", init);
