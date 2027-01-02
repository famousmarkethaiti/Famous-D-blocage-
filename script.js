// Navigation mobile
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#navigation");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "✕" : "☰";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// Recherche des tutoriels
const guideSearch = document.querySelector("#guideSearch");
const guideCards = [...document.querySelectorAll(".guide-card")];
const guideCount = document.querySelector("#resultCount");
const noGuideResults = document.querySelector("#noResults");

if (guideSearch && guideCards.length) {
  guideSearch.addEventListener("input", () => {
    const term = guideSearch.value.trim().toLocaleLowerCase("fr");
    let visible = 0;

    guideCards.forEach(card => {
      const tags = card.dataset.tags || "";
      const content = (card.innerText + " " + tags).toLocaleLowerCase("fr");
      const matches = content.includes(term);

      card.hidden = !matches;
      if (matches) visible++;
    });

    if (guideCount) {
      guideCount.textContent = `${visible} guide${visible > 1 ? "s" : ""}`;
    }
    if (noGuideResults) {
      noGuideResults.hidden = visible !== 0;
    }
  });
}

// Année du pied de page
const yearElement = document.querySelector("#year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Apparition progressive des cartes
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".guide-card, .step").forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

// Recherche par marque et modèle de téléphone
const phoneSearchInput = document.querySelector("#phoneSearchInput");
const phoneBrandCards = document.querySelectorAll(".phone-brand");

if (phoneSearchInput && phoneBrandCards.length) {
  phoneSearchInput.addEventListener("input", () => {
    const term = phoneSearchInput.value.trim().toLocaleLowerCase("fr");

    phoneBrandCards.forEach(card => {
      const brand = (card.dataset.brand || "").toLocaleLowerCase("fr");
      const models = (card.dataset.models || "").toLocaleLowerCase("fr");
      card.hidden = !(brand.includes(term) || models.includes(term));
    });
  });

  phoneBrandCards.forEach(card => {
    card.addEventListener("click", () => {
      const brand = card.dataset.brand;
      if (brand) {
        window.location.href = "modeles.html?brand=" + encodeURIComponent(brand);
      }
    });
  });
}
