document.documentElement.classList.add("js");

const whatsappNumber = "923368051169";
const whatsappUrl = (message) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

const year = document.querySelector("#current-year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
    mobileMenu.hidden = isExpanded;
  });

  mobileMenu.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement && event.target.hash) {
      mobileMenu.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    }
  });
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const projects = {
  bakery: {
    name: "Crumb & Co.",
    category: "FOOD & HOSPITALITY · CONCEPT DEMO",
    headline: "Good things<br><em>take flour.</em>",
    description: "A warm, inviting bakery concept with a clear menu, an easy path to ordering and a look inspired by fresh-from-the-oven craft.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1400&q=85",
    inquiry: "Crumb & Co. bakery website concept"
  },
  fashion: {
    name: "Form / Field",
    category: "FASHION & APPAREL · CONCEPT DEMO",
    headline: "Less, but<br><em>better.</em>",
    description: "An editorial storefront concept for a modern clothing label, designed to let the collection, photography and brand voice do the talking.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85",
    inquiry: "Form / Field fashion website concept"
  },
  business: {
    name: "Northline Studio",
    category: "PROFESSIONAL SERVICES · CONCEPT DEMO",
    headline: "Find your<br><em>true north.</em>",
    description: "A considered business website concept that gives a creative studio room to introduce its approach, services and point of view.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
    inquiry: "Northline Studio business website concept"
  },
  ecommerce: {
    name: "Stride Goods",
    category: "ONLINE RETAIL · CONCEPT DEMO",
    headline: "Move at<br><em>your pace.</em>",
    description: "An energetic e-commerce concept with a product-first layout and an uncluttered path from exploring the collection to the next step.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=85",
    inquiry: "Stride Goods e-commerce website concept"
  },
  restaurant: {
    name: "Olive & Ember",
    category: "FOOD & HOSPITALITY · CONCEPT DEMO",
    headline: "Seasonal food.<br><em>Always soulful.</em>",
    description: "A welcoming restaurant concept built around atmosphere, a clear menu and the little details that make someone want to book a table.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85",
    inquiry: "Olive & Ember restaurant website concept"
  }
};

const projectDialog = document.querySelector(".project-dialog");
const projectDialogContent = document.querySelector(".project-dialog__content");

if (projectDialog && projectDialogContent) {
  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
      const project = projects[button.dataset.project];
      if (!project) {
        return;
      }

      projectDialogContent.innerHTML = `
        <div class="project-dialog__preview" style="--preview-image: url('${project.image}')">
          <div class="project-dialog__preview-copy">
            <small>${project.category}</small>
            <h2 id="project-dialog-title">${project.headline}</h2>
          </div>
        </div>
        <div class="project-dialog__body">
          <p class="project-dialog__eyebrow">A CONCEPT BY AH WEB DESIGN</p>
          <p>${project.description} This is sample work, not a commissioned client project.</p>
          <div class="project-dialog__foot">
            <span>Concept preview · Illustrative sample work</span>
            <a class="button button--primary" href="${whatsappUrl(`Hi AH Web Design, I'd like to discuss a website inspired by the ${project.inquiry}.`)}" target="_blank" rel="noopener noreferrer">
              Create something for me <svg class="icon icon--arrow" aria-hidden="true"><use href="#i-arrow"></use></svg>
            </a>
          </div>
        </div>`;
      projectDialog.showModal();
    });
  });

  projectDialog.querySelector(".project-dialog__close").addEventListener("click", () => projectDialog.close());
  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) {
      projectDialog.close();
    }
  });
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    const formData = new FormData(contactForm);
    const message = [
      "Hi AH Web Design, I'd like to discuss a website project.",
      "",
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone")}`,
      `Package: ${formData.get("package")}`,
      "",
      "Project details:",
      String(formData.get("details"))
    ].join("\n");

    window.location.assign(whatsappUrl(message));
  });
}
