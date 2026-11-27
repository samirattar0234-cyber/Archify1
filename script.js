



const shuffleElements = document.querySelectorAll(".shuffle-text");

shuffleElements.forEach(function (element) {
  const text = element.dataset.text || "";
  const duration = Number(element.dataset.duration || 350);
  const stagger = Number(element.dataset.stagger || 30);
  const triggerOnce = element.dataset.triggerOnce === "true";
  const respectsReducedMotion =
    element.dataset.respectReducedMotion === "true" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  element.innerHTML = "";

  Array.from(text).forEach(function (character, index) {
    const characterElement = document.createElement("span");

    characterElement.className = "shuffle-char";
    if (index % 2 === 0) {
      characterElement.classList.add("is-even");
    }

    characterElement.style.setProperty("--shuffle-duration", duration + "ms");
    characterElement.style.setProperty("--shuffle-ease", "cubic-bezier(0.33, 1, 0.68, 1)");
    characterElement.style.setProperty(
      "--shuffle-delay",
      index * stagger + "ms",
    );
    characterElement.innerHTML = character === " " ? "&nbsp;" : character;
    element.appendChild(characterElement);
  });

  let hasAnimated = false;

  function playShuffle() {
    if (hasAnimated && triggerOnce) return;
    if (respectsReducedMotion) return;

    hasAnimated = true;
    element.classList.remove("is-animating");
    void element.offsetWidth;
    element.classList.add("is-animating");
  }

  const threshold = Number(element.dataset.threshold || 0.1);

  const shuffleObserver = new IntersectionObserver(
    function (entries, observer) {
      if (entries[0].isIntersecting) {
        playShuffle();
        if (triggerOnce) observer.unobserve(element);
      }
    },
    { threshold: threshold },
  );

  shuffleObserver.observe(element);

  if (element.dataset.triggerOnHover === "true") {
    element.addEventListener("mouseenter", playShuffle);
  }
});

const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

const navbarMenu = document.querySelector("#mainNavbar");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    if (navbarMenu.classList.contains("show")) {
      const collapse = bootstrap.Collapse.getOrCreateInstance(navbarMenu);

      collapse.hide();
    }
  });
});



const filterButtons = document.querySelectorAll(".filter-btn");

const projectItems = document.querySelectorAll(".project-item");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {

    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const selectedFilter = button.dataset.filter;

    projectItems.forEach(function (project) {
      const projectCategory = project.dataset.category;

      if (selectedFilter === "all" || selectedFilter === projectCategory) {
        project.classList.remove("is-hidden");
      } else {
        project.classList.add("is-hidden");
      }
    });
  });
});



const revealElements = document.querySelectorAll(
  ".about-text, .about-image-wrapper, .stat-item, " +
    ".projects-header, .project-item, .service-item, " +
    ".process-card, .team-card, .contact-section h2, " +
    ".contact-form, .footer-main",
);

revealElements.forEach(function (element) {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
  function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  },
);

revealElements.forEach(function (element) {
  revealObserver.observe(element);
});

const contactForm = document.querySelector("#contactForm");

const formMessage = document.querySelector("#formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();

      return;
    }

    formMessage.textContent =
      "Thank you! Your inquiry is ready. Connect a backend or email service to receive submissions.";

    contactForm.reset();
  });
}
