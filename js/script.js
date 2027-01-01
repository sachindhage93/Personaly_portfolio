// Sachin Dhage Portfolio - frontend JavaScript

const PROJECT_KEY = "sachinPortfolioProjects";
const USERS_KEY = "sachinPortfolioUsers";
const SESSION_KEY = "sachinPortfolioSession";
const MESSAGE_KEY = "sachinPortfolioMessages";

const defaultProjects = [
  {
    id: "hirehub",
    title: "HireHub – Online Job Portal",
    category: "web",
    description: "A recruitment management system designed for job seekers and recruiters. It includes job listings, applications and separate user dashboards.",
    features: ["Job seeker and recruiter dashboards", "Job listing and filtering", "Application status tracking"],
    technologies: ["Python", "Django", "SQL", "Bootstrap", "JavaScript"],
    icon: "bi-briefcase",
    repo: "https://github.com/sachindhage93/HireHub"
  },
  {
    id: "expense",
    title: "Expense Tracker",
    category: "finance",
    description: "A personal expense tracking application to record daily expenses, maintain monthly records and understand spending patterns.",
    features: ["Add and delete expenses", "Monthly expense records", "Spending charts"],
    technologies: ["Python Flask", "SQLite", "JavaScript", "Chart.js"],
    icon: "bi-wallet2",
    repo: ""
  }
];

function getProjects() {
  const stored = localStorage.getItem(PROJECT_KEY);
  if (!stored) {
    localStorage.setItem(PROJECT_KEY, JSON.stringify(defaultProjects));
    return [...defaultProjects];
  }
  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [...defaultProjects];
  } catch (error) {
    return [...defaultProjects];
  }
}

function saveProjects(projects) {
  localStorage.setItem(PROJECT_KEY, JSON.stringify(projects));
}

function safeText(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function showAlert(elementId, type, message) {
  const element = document.getElementById(elementId);
  if (element) {
    element.innerHTML = `<div class="alert alert-${type} mb-0">${safeText(message)}</div>`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Show the current year in all footers.
  document.querySelectorAll(".year").forEach(element => {
    element.textContent = new Date().getFullYear();
  });

  // Show featured project cards on the home page.
  const featuredContainer = document.getElementById("featuredProjects");
  if (featuredContainer) {
    featuredContainer.innerHTML = getProjects().slice(0, 2).map(project => `
      <div class="col-lg-6">
        <article class="project-card h-100">
          <div class="project-visual visual-blue"><i class="bi ${safeText(project.icon || "bi-code-square")}"></i></div>
          <div class="p-4">
            <span class="project-type">${safeText(project.category)}</span>
            <h3 class="h4 mt-2">${safeText(project.title)}</h3>
            <p class="text-secondary">${safeText(project.description)}</p>
            <div class="tags">${(project.technologies || []).map(item => `<span>${safeText(item)}</span>`).join("")}</div>
            <a class="project-repo" href="pages/projects.html">View project details <i class="bi bi-arrow-right"></i></a>
          </div>
        </article>
      </div>`).join("");
  }

  // Project search, category filter and sorting.
  const projectList = document.getElementById("projectList");
  if (projectList) {
    const searchInput = document.getElementById("projectSearch");
    const categoryInput = document.getElementById("projectCategory");
    const sortInput = document.getElementById("projectSort");
    const noResults = document.getElementById("noResults");

    function renderProjects() {
      let projects = getProjects();
      const searchTerm = searchInput.value.trim().toLowerCase();
      const category = categoryInput.value;

      projects = projects.filter(project => {
        const searchable = `${project.title} ${project.description} ${(project.technologies || []).join(" ")}`.toLowerCase();
        const categoryMatches = category === "all" || project.category === category;
        return categoryMatches && searchable.includes(searchTerm);
      });

      if (sortInput.value === "az") {
        projects.sort((first, second) => first.title.localeCompare(second.title));
      } else if (sortInput.value === "za") {
        projects.sort((first, second) => second.title.localeCompare(first.title));
      }

      projectList.innerHTML = projects.map(project => `
        <div class="col-lg-6">
          <article class="project-card h-100">
            <div class="project-visual ${project.category === "finance" ? "visual-green" : "visual-blue"}">
              <i class="bi ${safeText(project.icon || "bi-code-square")}"></i>
            </div>
            <div class="p-4">
              <span class="project-type">${safeText(project.category)}</span>
              <h3 class="h4 mt-2">${safeText(project.title)}</h3>
              <p class="text-secondary">${safeText(project.description)}</p>
              <h4 class="h6">Key features</h4>
              <ul class="text-secondary">${(project.features || []).map(feature => `<li>${safeText(feature)}</li>`).join("")}</ul>
              <div class="tags">${(project.technologies || []).map(item => `<span>${safeText(item)}</span>`).join("")}</div>
              ${project.repo ? `<a class="project-repo" href="${safeText(project.repo)}" target="_blank" rel="noopener noreferrer"><i class="bi bi-github"></i> View GitHub Repository</a>` : ""}
            </div>
          </article>
        </div>`).join("");

      noResults.classList.toggle("d-none", projects.length > 0);
    }

    [searchInput, categoryInput, sortInput].forEach(input => {
      input.addEventListener("input", renderProjects);
      input.addEventListener("change", renderProjects);
    });
    renderProjects();
  }

  // Validate the contact form and save the demo message in localStorage.
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      contactForm.classList.add("was-validated");
      if (!contactForm.checkValidity()) return;

      const messages = JSON.parse(localStorage.getItem(MESSAGE_KEY) || "[]");
      messages.push({
        name: document.getElementById("contactName").value.trim(),
        email: document.getElementById("contactEmail").value.trim(),
        subject: document.getElementById("contactSubject").value.trim(),
        message: document.getElementById("contactMessage").value.trim(),
        date: new Date().toISOString()
      });
      localStorage.setItem(MESSAGE_KEY, JSON.stringify(messages));
      showAlert("formStatus", "success", "Thank you! Your message has been saved in this browser demo.");
      contactForm.reset();
      contactForm.classList.remove("was-validated");
    });
  }

  // Register a demo user.
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", event => {
      event.preventDefault();
      registerForm.classList.add("was-validated");
      const password = document.getElementById("registerPassword");
      const confirmPassword = document.getElementById("confirmPassword");
      confirmPassword.setCustomValidity(password.value === confirmPassword.value ? "" : "Passwords do not match.");

      if (!registerForm.checkValidity()) return;

      const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
      const email = document.getElementById("registerEmail").value.trim().toLowerCase();
      if (users.some(user => user.email === email)) {
        showAlert("registerStatus", "warning", "This email is already registered. Please login.");
        return;
      }

      users.push({
        name: document.getElementById("registerName").value.trim(),
        email,
        password: password.value
      });
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      showAlert("registerStatus", "success", "Registration successful. You can now login.");
      registerForm.reset();
      registerForm.classList.remove("was-validated");
    });
  }

  // Demo login: checks the user registered in this browser.
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", event => {
      event.preventDefault();
      loginForm.classList.add("was-validated");
      if (!loginForm.checkValidity()) return;

      const email = document.getElementById("loginEmail").value.trim().toLowerCase();
      const password = document.getElementById("loginPassword").value;
      const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
      const matchedUser = users.find(user => user.email === email && user.password === password);

      if (!matchedUser) {
        showAlert("loginStatus", "danger", "Login details are incorrect. Register first or check your password.");
        return;
      }

      localStorage.setItem(SESSION_KEY, JSON.stringify({ name: matchedUser.name, email: matchedUser.email }));
      window.location.href = "dashboard.html";
    });
  }

  // Show or hide the password field.
  document.querySelectorAll("[data-password-toggle]").forEach(button => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.passwordToggle);
      input.type = input.type === "password" ? "text" : "password";
      button.textContent = input.type === "password" ? "Show" : "Hide";
    });
  });

  // Protect the dashboard with a simple frontend session check.
  const dashboardRows = document.getElementById("dashboardProjectRows");
  if (dashboardRows) {
    if (!localStorage.getItem(SESSION_KEY)) {
      window.location.href = "login.html";
      return;
    }

    const modal = new bootstrap.Modal(document.getElementById("projectModal"));
    const projectForm = document.getElementById("projectForm");

    function renderDashboard() {
      const projects = getProjects();
      document.getElementById("totalCount").textContent = projects.length;
      document.getElementById("webCount").textContent = projects.filter(item => item.category === "web").length;
      document.getElementById("financeCount").textContent = projects.filter(item => item.category === "finance").length;

      dashboardRows.innerHTML = projects.length ? projects.map(project => `
        <tr>
          <td class="fw-semibold">${safeText(project.title)}</td>
          <td><span class="badge text-bg-light">${safeText(project.category)}</span></td>
          <td class="small text-secondary">${safeText(project.description)}</td>
          <td class="text-end text-nowrap">
            <button class="btn btn-sm btn-outline-primary me-1" data-edit="${safeText(project.id)}" aria-label="Edit project"><i class="bi bi-pencil"></i></button>
            <button class="btn btn-sm btn-outline-danger" data-delete="${safeText(project.id)}" aria-label="Delete project"><i class="bi bi-trash"></i></button>
          </td>
        </tr>`).join("") : `<tr><td colspan="4" class="text-center text-secondary py-4">No projects available. Add your first project.</td></tr>`;
    }

    document.getElementById("addProjectButton").addEventListener("click", () => {
      projectForm.reset();
      document.getElementById("projectId").value = "";
      document.getElementById("projectModalTitle").textContent = "Add Project";
    });

    dashboardRows.addEventListener("click", event => {
      const editButton = event.target.closest("[data-edit]");
      const deleteButton = event.target.closest("[data-delete]");
      let projects = getProjects();

      if (editButton) {
        const project = projects.find(item => item.id === editButton.dataset.edit);
        if (!project) return;
        document.getElementById("projectId").value = project.id;
        document.getElementById("projectTitle").value = project.title;
        document.getElementById("projectCategory").value = project.category;
        document.getElementById("projectDescription").value = project.description;
        document.getElementById("projectModalTitle").textContent = "Edit Project";
        modal.show();
      }

      if (deleteButton && window.confirm("Are you sure you want to delete this project?")) {
        projects = projects.filter(item => item.id !== deleteButton.dataset.delete);
        saveProjects(projects);
        renderDashboard();
        showAlert("dashboardNotice", "success", "Project deleted successfully.");
      }
    });

    projectForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!projectForm.checkValidity()) {
        projectForm.reportValidity();
        return;
      }

      const id = document.getElementById("projectId").value;
      const existing = getProjects();
      const updatedProject = {
        id: id || `project-${Date.now()}`,
        title: document.getElementById("projectTitle").value.trim(),
        category: document.getElementById("projectCategory").value,
        description: document.getElementById("projectDescription").value.trim(),
        features: ["Project details and learning outcomes"],
        technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
        icon: "bi-code-square",
        repo: ""
      };

      const newProjects = id
        ? existing.map(project => project.id === id ? { ...project, ...updatedProject } : project)
        : [...existing, updatedProject];

      saveProjects(newProjects);
      modal.hide();
      renderDashboard();
      showAlert("dashboardNotice", "success", id ? "Project updated successfully." : "Project added successfully.");
    });

    renderDashboard();
  }

  // Logout from the demo dashboard.
  const logoutButton = document.getElementById("logoutButton");
  if (logoutButton) {
    logoutButton.addEventListener("click", () => {
      localStorage.removeItem(SESSION_KEY);
      window.location.href = "../index.html";
    });
  }
});
