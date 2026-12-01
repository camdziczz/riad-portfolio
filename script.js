const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Reveal sections as they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Switch between cool blue and warm orange/red accents.
document.querySelector(".theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("warm-mode");
});

// Copy Discord username after you replace the placeholder in index.html.
const toast = document.querySelector(".toast");
let toastTimer;
document.querySelector(".discord-link").addEventListener("click", async event => {
  const username = event.currentTarget.dataset.copy;
  if (!username || username === "YOUR_DISCORD_USERNAME") {
    showToast("Add your Discord username in index.html first.");
    return;
  }
  try {
    await navigator.clipboard.writeText(username);
    showToast("Discord username copied!");
  } catch {
    showToast("Clipboard unavailable — Discord: " + username);
  }
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.querySelector("#year").textContent = new Date().getFullYear();
