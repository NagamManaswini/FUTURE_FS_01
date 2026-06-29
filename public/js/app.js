document.addEventListener("DOMContentLoaded", () => {
  // Check that portfolioData is loaded
  const data = window.portfolioData;
  if (!data) {
    console.error("Portfolio data failed to load.");
    return;
  }

  /* --------------------------------------------------------------------------
     1. INITIALIZE & BIND STATIC DATA FROM data.js
     -------------------------------------------------------------------------- */
  const initStaticData = () => {
    // Hero Bio & Details
    document.getElementById("hero-bio-placeholder").textContent = data.personal.bio;
    document.getElementById("info-location").textContent = data.personal.location;
    
    const emailLink = document.getElementById("info-email");
    emailLink.textContent = data.personal.email;
    emailLink.href = `mailto:${data.personal.email}`;

    // Mailto links updates
    document.querySelectorAll(".mailto-link").forEach(link => {
      link.textContent = data.personal.email;
      link.href = `mailto:${data.personal.email}`;
    });

    // Resume Download links
    const resumeBtn = document.getElementById("resume-download-btn");
    if (resumeBtn) resumeBtn.href = data.personal.resumeUrl;

    const heroResumeBtn = document.getElementById("hero-resume-btn");
    if (heroResumeBtn) heroResumeBtn.href = data.personal.resumeUrl;

    // Socials
    const githubLink = document.getElementById("social-github");
    const linkedinLink = document.getElementById("social-linkedin");
    const twitterLink = document.getElementById("social-twitter");

    if (githubLink) githubLink.href = data.personal.github;
    if (linkedinLink) linkedinLink.href = data.personal.linkedin;
    if (twitterLink) twitterLink.href = data.personal.twitter;
  };

  /* --------------------------------------------------------------------------
     2. POPULATE RESUME TIMELINES
     -------------------------------------------------------------------------- */
  const populateTimelines = () => {
    const workTimeline = document.getElementById("timeline-work");
    const eduTimeline = document.getElementById("timeline-education");

    // Populate Work
    workTimeline.innerHTML = data.experience.map(item => `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-meta">
          <h4 class="timeline-role">${item.role}</h4>
          <span class="timeline-period">${item.period}</span>
        </div>
        <div class="timeline-company">${item.company}</div>
        <p class="timeline-desc">${item.description}</p>
      </div>
    `).join("");

    // Populate Education
    eduTimeline.innerHTML = data.education.map(item => `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-meta">
          <h4 class="timeline-role">${item.degree}</h4>
          <span class="timeline-period">${item.period}</span>
        </div>
        <div class="timeline-company">${item.school}</div>
        <p class="timeline-desc">${item.description}</p>
      </div>
    `).join("");
  };

  /* --------------------------------------------------------------------------
     3. POPULATE SKILLS LIST (WITH GLOWING CARDS AND ICONS)
     -------------------------------------------------------------------------- */
  const populateSkills = () => {
    const skillsContainer = document.getElementById("skills-container");
    
    skillsContainer.innerHTML = data.skills.map(cat => `
      <div class="col-lg-3 col-md-6 col-sm-12 skill-card-wrapper mb-4 fade-in">
        <div class="skill-category-card glass-card h-100 border-0 p-4">
          <h3 class="subsection-title text-center mb-4" style="font-size: 1.2rem; color: var(--accent-light);">${cat.category}</h3>
          <div class="row g-3">
            ${cat.items.map(skill => `
              <div class="col-6">
                <div class="skill-badge-card d-flex flex-column align-items-center justify-content-center p-3 text-center h-100">
                  <div class="skill-icon-wrap mb-2" style="color: ${skill.color || 'var(--accent-light)'};">
                    <i class="${skill.icon || 'fa-solid fa-code'} fs-3"></i>
                  </div>
                  <span class="skill-badge-name small">${skill.name}</span>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `).join("");
  };

  /* --------------------------------------------------------------------------
     4. POPULATE PROJECTS GRID & DIALOG ACTIONS
     -------------------------------------------------------------------------- */
  const populateProjects = () => {
    const projectsGrid = document.getElementById("projects-grid");
    
    projectsGrid.innerHTML = data.projects.map(proj => `
      <div class="col-lg-6 col-md-6 col-sm-12 project-card-wrapper mb-4" data-category="${proj.category}" id="${proj.id}">
        <div class="project-card glass-card h-100 border-0">
          <div class="project-card-image-box">
            <img src="${proj.image}" alt="${proj.title}" class="project-thumbnail">
            <div class="project-card-overlay">
              <button type="button" class="btn-view-details" data-id="${proj.id}">Explore Details</button>
            </div>
          </div>
          <div class="project-details-card">
            <span class="project-tag">${proj.category}</span>
            <h3 class="project-card-title">${proj.title}</h3>
            <p class="project-card-desc text-secondary">${proj.description}</p>
            <div class="project-stack-wrap mt-auto">
              ${proj.tech.map(t => `<span class="stack-tag">${t}</span>`).join("")}
            </div>
          </div>
        </div>
      </div>
    `).join("");

    // Bind Modals Trigger
    document.querySelectorAll(".btn-view-details").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.target.getAttribute("data-id");
        openProjectModal(id);
      });
    });
  };

  /* --------------------------------------------------------------------------
     5. BOOTSTRAP MODAL HANDLER
     -------------------------------------------------------------------------- */
  const openProjectModal = (id) => {
    const proj = data.projects.find(p => p.id === id);
    if (!proj) return;

    const modalBody = document.getElementById("modal-body-content");
    modalBody.innerHTML = `
      <div class="modal-img-container mb-4">
        <img src="${proj.image}" alt="${proj.title}" class="modal-img">
      </div>
      <div class="modal-header-meta mb-3">
        <span class="project-tag">${proj.category}</span>
        <h3 class="modal-title">${proj.title}</h3>
        <div class="modal-tech-stack mt-2 d-flex flex-wrap gap-2">
          ${proj.tech.map(t => `<span class="stack-tag">${t}</span>`).join("")}
        </div>
      </div>
      <div class="row g-4 modal-details-grid">
        <div class="col-md-7 modal-left-details">
          <h4 class="modal-description-title">Overview</h4>
          <p class="modal-desc-text">${proj.description}</p>
          
          <h4 class="modal-description-title">Architecture & Code</h4>
          <p class="modal-desc-text">${proj.architecture}</p>
        </div>
        <div class="col-md-5 modal-right-details">
          <h4 class="modal-features-title">Key Integrations</h4>
          <ul class="modal-features-list p-0">
            ${proj.features.map(feat => `<li>${feat}</li>`).join("")}
          </ul>
          
          <div class="modal-actions-container d-flex gap-2 mt-4">
            <a href="${proj.github}" target="_blank" class="btn btn-primary px-3 py-2 fs-6 ${proj.live ? 'w-50' : 'w-100'} justify-content-center">
              <i class="fa-brands fa-github"></i> <span>Repository</span>
            </a>
            ${proj.live ? `
            <a href="${proj.live}" target="_blank" class="btn btn-secondary px-3 py-2 fs-6 w-50 justify-content-center">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> <span>Live Demo</span>
            </a>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    // Trigger Bootstrap Modal instance
    const modalEl = document.getElementById("project-modal");
    const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
    bsModal.show();
  };

  /* --------------------------------------------------------------------------
     6. PORTFOLIO / PROJECTS FILTER
     -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectWrappers = () => document.querySelectorAll(".project-card-wrapper");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Toggle Active Filter buttons
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterVal = btn.getAttribute("data-filter");

      projectWrappers().forEach(card => {
        const cardCat = card.getAttribute("data-category");
        if (filterVal === "all" || cardCat === filterVal) {
          card.classList.remove("hide");
        } else {
          card.classList.add("hide");
        }
      });
    });
  });


  /* --------------------------------------------------------------------------
     8. INTERACTIVE TIMELINE TABS
     -------------------------------------------------------------------------- */
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      tabContents.forEach(c => c.classList.remove("active"));

      btn.classList.add("active");
      const tabId = `tab-${btn.getAttribute("data-tab")}`;
      document.getElementById(tabId).classList.add("active");
    });
  });

  /* --------------------------------------------------------------------------
     9. INTERSECTION OBSERVER FOR FADES & PROGRESS BARS
     -------------------------------------------------------------------------- */
  const initObservers = () => {
    // Fade/Slide In triggers
    const fadeElements = document.querySelectorAll(".fade-in");
    
    const fadeObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("appear");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => fadeObserver.observe(el));
  };

  /* --------------------------------------------------------------------------
     10. THEME SWITCH TOGGLE LOGIC
     -------------------------------------------------------------------------- */
  const themeToggleBtn = document.getElementById("theme-toggle");
  const currentTheme = localStorage.getItem("theme") || "dark";

  // Apply saved theme state
  document.documentElement.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);

  themeToggleBtn.addEventListener("click", () => {
    let theme = document.documentElement.getAttribute("data-theme");
    let nextTheme = theme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    updateThemeIcon(nextTheme);
  });

  function updateThemeIcon(theme) {
    const icon = themeToggleBtn.querySelector("i");
    if (theme === "dark") {
      icon.className = "fa-solid fa-sun";
      themeToggleBtn.title = "Toggle Light Mode";
    } else {
      icon.className = "fa-solid fa-moon";
      themeToggleBtn.title = "Toggle Dark Mode";
    }
  }

  /* --------------------------------------------------------------------------
     11. DYNAMIC INTERACTIVE PARTICLES CANVAS
     -------------------------------------------------------------------------- */
  const initCanvas = () => {
    const canvas = document.getElementById("canvas-bg");
    const ctx = canvas.getContext("2d");
    let particlesArray = [];
    
    // Mouse coords
    let mouse = {
      x: null,
      y: null,
      radius: 120
    };

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener("mouseout", () => {
      mouse.x = null;
      mouse.y = null;
    });

    // Resize canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    window.addEventListener("resize", resizeCanvas);

    class Particle {
      constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
      }

      update() {
        // Bounce on borders
        if (this.x > canvas.width || this.x < 0) {
          this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
          this.directionY = -this.directionY;
        }

        // Mouse hover interaction
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius + this.size) {
          if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
            this.x += 2;
          }
          if (mouse.x > this.x && this.x > this.size * 10) {
            this.x -= 2;
          }
          if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
            this.y += 2;
          }
          if (mouse.y > this.y && this.y > this.size * 10) {
            this.y -= 2;
          }
        }

        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
      }
    }

    const initParticles = () => {
      particlesArray = [];
      let numberOfParticles = Math.floor((canvas.width * canvas.height) / 12000);
      if (numberOfParticles > 120) numberOfParticles = 120; // Cap to avoid cpu lagging

      // Fetch color variables
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const particleColor = isLight ? "rgba(79, 70, 229, 0.18)" : "rgba(129, 140, 248, 0.22)";

      for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 2) + 1.5;
        let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 0.8) - 0.4;
        let directionY = (Math.random() * 0.8) - 0.4;

        particlesArray.push(new Particle(x, y, directionX, directionY, size, particleColor));
      }
    };

    // Draw connecting lines
    const connect = () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const maxDistance = 140;

      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          let dx = particlesArray[a].x - particlesArray[b].x;
          let dy = particlesArray[a].y - particlesArray[b].y;
          let distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            let alpha = 1 - (distance / maxDistance);
            ctx.strokeStyle = isLight 
              ? `rgba(79, 70, 229, ${alpha * 0.08})` 
              : `rgba(99, 102, 241, ${alpha * 0.12})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    };

    // Animation Loop
    const animate = () => {
      requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
      }
      connect();
    };

    // React to theme changes on canvas particles colors
    const observer = new MutationObserver(() => {
      initParticles();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
    animate();
  };

  /* --------------------------------------------------------------------------
     12. CONTACT FORM SUBMISSION WITH SERVER-SIDE SYNC
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById("contact-form");
  const formStatusOverlay = document.getElementById("form-status-overlay");
  const statusIcon = document.getElementById("status-icon");
  const statusTitle = document.getElementById("status-title");
  const statusText = document.getElementById("status-text");
  const statusCloseBtn = document.getElementById("status-close-btn");

  // Validate form fields
  const validateForm = (name, email, message) => {
    let isValid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Reset errors
    document.querySelectorAll(".form-group").forEach(el => el.classList.remove("error"));

    if (!name) {
      document.getElementById("form-name").parentElement.classList.add("error");
      document.getElementById("name-error").textContent = "Please enter your name.";
      isValid = false;
    }
    if (!email || !emailRegex.test(email)) {
      document.getElementById("form-email").parentElement.classList.add("error");
      document.getElementById("email-error").textContent = "Please enter a valid email address.";
      isValid = false;
    }
    if (!message) {
      document.getElementById("form-message").parentElement.classList.add("error");
      document.getElementById("message-error").textContent = "Message field cannot be empty.";
      isValid = false;
    }

    return isValid;
  };

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("form-name").value.trim();
    const email = document.getElementById("form-email").value.trim();
    const subject = document.getElementById("form-subject").value.trim();
    const message = document.getElementById("form-message").value.trim();

    if (!validateForm(name, email, message)) {
      return;
    }

    // Show Loading Panel overlay
    formStatusOverlay.classList.add("show");
    statusIcon.className = "status-icon";
    statusIcon.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
    statusTitle.textContent = "Sending Message...";
    statusText.textContent = "Your details are being validated and logged into our API backend.";
    statusCloseBtn.classList.add("hide");

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message })
      });

      const resData = await response.json();

      if (response.ok) {
        // Success
        statusIcon.className = "status-icon success";
        statusIcon.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
        statusTitle.textContent = "Message Sent!";
        statusText.textContent = resData.message || "Thank you. We will get in touch shortly.";
        contactForm.reset();
      } else {
        // Server level rejection
        throw new Error(resData.message || "Backend rejected query");
      }
    } catch (err) {
      // Error occurred
      statusIcon.className = "status-icon error";
      statusIcon.innerHTML = '<i class="fa-solid fa-circle-xmark"></i>';
      statusTitle.textContent = "Submission Failed";
      statusText.textContent = err.message || "Something went wrong while dispatching form. Check connection.";
    } finally {
      statusCloseBtn.classList.remove("hide");
    }
  });

  statusCloseBtn.addEventListener("click", () => {
    formStatusOverlay.classList.remove("show");
  });

  /* --------------------------------------------------------------------------
     13. MOBILE MENU COLLAPSE BEHAVIORS (BOOTSTRAP INSTANCE)
     -------------------------------------------------------------------------- */
  const navbarCollapseEl = document.getElementById("navbarNav");
  const navLinks = document.querySelectorAll(".nav-link");

  // Ensure menu collapses when list link items are selected in mobile breakpoint
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapseEl);
      if (bsCollapse && window.innerWidth < 992) {
        bsCollapse.hide();
      }
    });
  });

  /* --------------------------------------------------------------------------
     14. SCROLL TO TOP & HEADER SHADOW SCROLL TRIGGER
     -------------------------------------------------------------------------- */
  const scrollTopBtn = document.getElementById("scroll-to-top");
  const header = document.getElementById("main-header");

  window.addEventListener("scroll", () => {
    // Show/Hide Scroll-To-Top button
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }

    // Nav blur shadow dynamic styling
    if (window.scrollY > 40) {
      header.style.transform = "translateY(0)";
      header.style.boxShadow = "0 8px 30px rgba(0, 0, 0, 0.35)";
      if (document.documentElement.getAttribute("data-theme") === "light") {
        header.style.boxShadow = "0 8px 30px rgba(0, 0, 0, 0.05)";
      }
    } else {
      header.style.boxShadow = "none";
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Scroll Spy Active Nav styling
  const sections = document.querySelectorAll("section");

  window.addEventListener("scroll", () => {
    let current = "";
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });

  /* --------------------------------------------------------------------------
     15. INITIALIZE ALL COMPONENTS
     -------------------------------------------------------------------------- */
  initStaticData();
  populateTimelines();
  populateSkills();
  populateProjects();
  initObservers();
  initCanvas();
  
  // Custom class trigger for onload visual animation
  setTimeout(() => {
    document.querySelectorAll(".fade-in").forEach(el => {
      el.classList.add("appear");
    });
  }, 100);
});
