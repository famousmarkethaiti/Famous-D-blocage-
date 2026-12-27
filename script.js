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
.site-logo {
  width: 58px;
  height: 58px;
  object-fit: contain;
  display: block;
  flex-shrink: 0;
  border-radius: 8px;
}
