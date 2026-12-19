// Dharani Selvan S. — portfolio interactions
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];

  // Accessible mobile navigation
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    menuToggle.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  navItems.forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) {
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
  }));

  // Highlight the section currently in view
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navItems.forEach(link => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    sections.forEach(section => navObserver.observe(section));

    // Reveal content as it enters the viewport
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
  } else {
    document.querySelectorAll(".reveal").forEach(element => element.classList.add("visible"));
  }

  // Decorative terminal typing — does not represent a real scan
  const typedCommand = document.getElementById("typedCommand");
  const commands = ["learning --continuously", "analyzing --pcap", "building --secure-systems"];
  if (typedCommand && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let commandIndex = 0;
    let characterIndex = commands[0].length;
    let deleting = false;
    const type = () => {
      const current = commands[commandIndex];
      if (!deleting) {
        characterIndex++;
        typedCommand.textContent = current.slice(0, characterIndex);
        if (characterIndex >= current.length) {
          deleting = true;
          setTimeout(type, 1500);
          return;
        }
      } else {
        characterIndex--;
        typedCommand.textContent = current.slice(0, characterIndex);
        if (characterIndex <= 0) {
          deleting = false;
          commandIndex = (commandIndex + 1) % commands.length;
        }
      }
      setTimeout(type, deleting ? 45 : 85);
    };
    setTimeout(type, 1500);
  }

  // Resume buttons work after resume.pdf is added beside index.html.
  document.querySelectorAll("[data-resume]").forEach(link => {
    link.addEventListener("click", event => {
      if (link.getAttribute("href") === "resume.pdf") {
        // The browser will download resume.pdf if that file exists.
        // If it is missing, show a helpful message instead of navigating to a dead link.
        fetch("resume.pdf", { method: "HEAD" }).then(response => {
          if (!response.ok) {
            event.preventDefault();
            alert("Add your resume PDF as 'resume.pdf' in the portfolio folder, then this button will work.");
          }
        }).catch(() => {
          // Local file previews may block fetch; allow the normal download action.
        });
      }
    });
  });

  // Contact form validates fields and opens the user's email application.
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    feedback.className = "form-feedback";
    if (!form.reportValidity()) {
      feedback.textContent = "Please complete all fields with valid information.";
      feedback.classList.add("error");
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name")).trim();
    const email = String(formData.get("email")).trim();
    const message = String(formData.get("message")).trim();
    if (name.length < 2 || message.length < 10) {
      feedback.textContent = "Please enter a name of at least 2 characters and a message of at least 10 characters.";
      feedback.classList.add("error");
      return;
    }

    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    feedback.textContent = "Your email application should open with the message prepared. Nothing has been sent by this website.";
    feedback.classList.add("success");
    window.location.href = `mailto:dharani24sk@gmail.com?subject=${subject}&body=${body}`;
  });

  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();
});
