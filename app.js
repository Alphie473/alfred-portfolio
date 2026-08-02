// Developer Portfolio Application Script
document.addEventListener('DOMContentLoaded', () => {
  initPortfolio();
});

function initPortfolio() {
  renderHeaderAndHero();
  renderSkills();
  renderProjects('All');
  renderTimeline();
  renderContactInfo();
  setupTerminal();
  setupThemeSwitcher();
  setupProjectFilters();
  setupContactForm();
  setupScrollAnimations();
}

/* ==========================================================================
   RENDER COMPONENT FUNCTIONS
   ========================================================================== */
function renderHeaderAndHero() {
  const info = portfolioData.personalInfo;
  
  // Set text content
  document.querySelectorAll('.developer-name').forEach(el => el.textContent = info.name);
  document.querySelectorAll('.developer-role').forEach(el => el.textContent = info.role);
  
  const heroTagline = document.getElementById('hero-tagline');
  if (heroTagline) heroTagline.textContent = info.tagline;

  const heroStats = document.getElementById('hero-stats-container');
  if (heroStats) {
    heroStats.innerHTML = `
      <div class="stat-item">
        <span class="stat-number">${info.experienceYears}+</span>
        <span class="stat-label">Years Exp.</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">${info.projectsCount}+</span>
        <span class="stat-label">Projects Built</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">${info.commitsCount}</span>
        <span class="stat-label">Git Commits</span>
      </div>
    `;
  }

  // Update social links
  const githubLinks = document.querySelectorAll('.github-link');
  githubLinks.forEach(link => link.href = info.github);
}

function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container) return;

  container.innerHTML = portfolioData.skillCategories.map(cat => `
    <div class="glass-card skill-card">
      <div class="skill-card-header">
        <div class="skill-icon">
          <i class="fas ${cat.icon}"></i>
        </div>
        <h3>${cat.name}</h3>
      </div>
      <div class="skill-list">
        ${cat.skills.map(skill => `
          <div class="skill-item">
            <div class="skill-info">
              <span class="skill-name">${skill.name}</span>
              <span class="skill-percentage">${skill.level}%</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" data-level="${skill.level}"></div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function renderProjects(filterCategory = 'All') {
  const container = document.getElementById('projects-container');
  if (!container) return;

  const filtered = filterCategory === 'All' 
    ? portfolioData.projects 
    : portfolioData.projects.filter(p => p.category.toLowerCase().includes(filterCategory.toLowerCase()) || p.tags.some(t => t.toLowerCase().includes(filterCategory.toLowerCase())));

  container.innerHTML = filtered.map(proj => `
    <div class="glass-card project-card">
      <div class="project-banner" style="background: ${proj.gradient}">
        <div class="project-banner-overlay"></div>
        <span class="project-badge">${proj.category}</span>
        <i class="fas fa-layer-group project-icon-large"></i>
      </div>
      <div class="project-content">
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-description">${proj.description}</p>
        <div class="project-tags">
          ${proj.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="project-links">
          <a href="${proj.githubUrl}" target="_blank" class="project-link-btn">
            <i class="fab fa-github"></i> Repository
          </a>
          <button class="project-link-btn btn-details" onclick="openProjectModal('${proj.id}')">
            <i class="fas fa-arrow-right"></i> Details
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderTimeline() {
  const container = document.getElementById('experience-timeline');
  if (!container) return;

  container.innerHTML = portfolioData.experiences.map(exp => `
    <div class="timeline-item">
      <div class="timeline-marker"></div>
      <div class="glass-card timeline-card">
        <div class="timeline-header">
          <div>
            <h3 class="timeline-role">${exp.role}</h3>
            <span class="timeline-company">${exp.company} • ${exp.location}</span>
          </div>
          <span class="timeline-period">${exp.period}</span>
        </div>
        <p class="timeline-description" style="color: var(--text-muted); margin-top: 0.5rem;">${exp.description}</p>
        <ul class="timeline-bullets">
          ${exp.achievements.map(a => `<li>${a}</li>`).join('')}
        </ul>
      </div>
    </div>
  `).join('');
}

function renderContactInfo() {
  const info = portfolioData.personalInfo;
  const emailEl = document.getElementById('contact-email');
  const phoneEl = document.getElementById('contact-phone');
  const githubEl = document.getElementById('contact-github');
  
  if (emailEl) emailEl.textContent = info.email;
  if (phoneEl) phoneEl.textContent = info.phone;
  if (githubEl) githubEl.textContent = info.github.replace('https://', '');
}

/* ==========================================================================
   DEVELOPER TERMINAL EMULATOR
   ========================================================================== */
function setupTerminal() {
  const body = document.getElementById('terminal-body');
  const input = document.getElementById('terminal-input');
  if (!input || !body) return;

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const command = input.value.trim().toLowerCase();
      if (command.length > 0) {
        executeTerminalCommand(command, body);
        input.value = '';
      }
    }
  });
}

function executeTerminalCommand(cmd, body) {
  // Append command line
  const line = document.createElement('div');
  line.className = 'terminal-line';
  line.innerHTML = `<span class="prompt-symbol">alphie@dev:~$</span> <span>${cmd}</span>`;
  body.appendChild(line);

  // Command handlers
  if (cmd === 'clear') {
    body.innerHTML = '';
    return;
  }

  if (cmd.startsWith('theme ')) {
    const themeName = cmd.split(' ')[1];
    if (['cyan', 'purple', 'green', 'gold'].includes(themeName)) {
      setTheme(themeName);
      appendTerminalOutput(body, `Theme updated to '${themeName}'!`);
    } else {
      appendTerminalOutput(body, `Unknown theme '${themeName}'. Available: cyan, purple, green, gold`);
    }
    body.scrollTop = body.scrollHeight;
    return;
  }

  const response = portfolioData.terminalCommands[cmd];
  if (response) {
    appendTerminalOutput(body, response);
  } else {
    appendTerminalOutput(body, `Command not found: '${cmd}'. Type 'help' for available commands.`);
  }

  body.scrollTop = body.scrollHeight;
}

function appendTerminalOutput(body, text) {
  const output = document.createElement('div');
  output.className = 'terminal-output';
  output.textContent = text;
  body.appendChild(output);
}

/* ==========================================================================
   THEME SWITCHER
   ========================================================================== */
function setupThemeSwitcher() {
  const dots = document.querySelectorAll('.theme-dot');
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const theme = dot.getAttribute('data-theme');
      setTheme(theme);
    });
  });
}

function setTheme(themeName) {
  document.body.className = `theme-${themeName}`;
  document.querySelectorAll('.theme-dot').forEach(d => {
    d.classList.toggle('active', d.getAttribute('data-theme') === themeName);
  });
  showToast(`Theme changed to ${themeName.toUpperCase()}`);
}

/* ==========================================================================
   PROJECT FILTERS & MODAL
   ========================================================================== */
function setupProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-filter');
      renderProjects(category);
    });
  });
}

window.openProjectModal = function(projectId) {
  const proj = portfolioData.projects.find(p => p.id === projectId);
  if (!proj) return;

  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body-content');
  if (!modal || !modalBody) return;

  modalBody.innerHTML = `
    <div style="height: 120px; background: ${proj.gradient}; border-radius: 12px; margin-bottom: 1.5rem; display: flex; align-items: center; justify-content: center; position: relative;">
      <i class="fas fa-code" style="font-size: 3rem; color: #fff;"></i>
      <span style="position: absolute; bottom: 10px; right: 10px; background: rgba(0,0,0,0.6); padding: 4px 12px; border-radius: 20px; font-size: 0.8rem;">${proj.category}</span>
    </div>
    <h2>${proj.title}</h2>
    <p style="color: var(--accent); font-weight: 500; margin: 0.5rem 0 1rem 0;">${proj.tagline}</p>
    <p style="color: var(--text-muted); line-height: 1.6; margin-bottom: 1.5rem;">${proj.description}</p>
    
    <h4 style="margin-bottom: 0.5rem;">Key Architecture Features:</h4>
    <ul style="padding-left: 1.25rem; color: var(--text-muted); margin-bottom: 1.5rem;">
      ${proj.features.map(f => `<li style="margin-bottom: 0.4rem;">${f}</li>`).join('')}
    </ul>

    <div style="background: rgba(255,255,255,0.03); padding: 1rem; border-radius: 8px; border: 1px solid var(--border-color); margin-bottom: 1.5rem;">
      <span style="color: var(--accent); font-family: var(--font-code); font-size: 0.85rem;">⚡ METRICS: ${proj.metrics}</span>
    </div>

    <div style="display: flex; gap: 1rem; justify-content: flex-end;">
      <a href="${proj.githubUrl}" target="_blank" class="btn btn-outline">
        <i class="fab fa-github"></i> View Repository
      </a>
      <button class="btn btn-primary" onclick="closeModal()">Close Preview</button>
    </div>
  `;

  modal.classList.add('active');
};

window.closeModal = function() {
  const modal = document.getElementById('project-modal');
  if (modal) modal.classList.remove('active');
};

/* ==========================================================================
   CONTACT FORM & TOAST
   ========================================================================== */
function setupContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;

    showToast(`Thank you ${name}! Your message has been dispatched.`);
    form.reset();
  });
}

function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fas fa-check-circle accent-text"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

/* ==========================================================================
   SCROLL ANIMATIONS (SKILLS FILL)
   ========================================================================== */
function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fillBars = entry.target.querySelectorAll('.progress-fill');
        fillBars.forEach(bar => {
          const level = bar.getAttribute('data-level');
          bar.style.width = `${level}%`;
        });
      }
    });
  }, { threshold: 0.2 });

  const skillsSection = document.getElementById('skills');
  if (skillsSection) observer.observe(skillsSection);
}
