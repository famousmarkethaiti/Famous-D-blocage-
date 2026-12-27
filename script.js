const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#navigation");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "✕" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

const search = document.querySelector("#guideSearch");
const cards = [...document.querySelectorAll(".guide-card")];
const count = document.querySelector("#resultCount");
const noResults = document.querySelector("#noResults");
search.addEventListener("input", () => {
  const term = search.value.trim().toLocaleLowerCase("fr");
  let visible = 0;
  cards.forEach(card => {
    const text = (card.innerText + " " + card.dataset.tags).toLocaleLowerCase("fr");
    const match = text.includes(term);
    card.hidden = !match;
    if (match) visible++;
  });
  count.textContent = `${visible} guide${visible > 1 ? "s" : ""}`;
  noResults.hidden = visible !== 0;
});
document.querySelector("#year").textContent = new Date().getFullYear();

// Smooth reveal for content cards, with a graceful fallback for older browsers.
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".guide-card, .step").forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}
// FAMOUS DÉBLOCAGE - PHONE SEARCH
const phoneSearchInput = document.querySelector("#phoneSearchInput");
const phoneBrandCards = document.querySelectorAll(".phone-brand");

if (phoneSearchInput && phoneBrandCards.length) {

  phoneSearchInput.addEventListener("input", () => {
    const search = phoneSearchInput.value
      .toLowerCase()
      .trim();

    phoneBrandCards.forEach(card => {
      const brand = card.dataset.brand.toLowerCase();
      const models = card.dataset.models.toLowerCase();

      const matches =
        brand.includes(search) ||
        models.includes(search);

      card.hidden = !matches;
    });
  });

  phoneBrandCards.forEach(card => {
    card.addEventListener("click", () => {
      phoneBrandCards.forEach(item => {
        item.classList.remove("selected");
      });

      card.classList.add("selected");

      phoneSearchInput.value = card.dataset.brand;

      phoneSearchInput.dispatchEvent(
        new Event("input")
      );
    });
  });
}
