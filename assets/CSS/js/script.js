// ===== 1. HAMBURGER MENU =====
const navMenu = document.getElementById("navMenu");
const menuToggle = document.getElementById("menuToggle");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");
    const icon = menuToggle.querySelector("i");
    if (icon) {
      if (isOpen) {
        icon.classList.replace("fa-bars", "fa-xmark");
      } else {
        icon.classList.replace("fa-xmark", "fa-bars");
      }
    }
  });

  // Kalo link di klik, menu nutup sendiri
  document.querySelectorAll("#navMenu a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      const icon = menuToggle.querySelector("i");
      if (icon) icon.classList.replace("fa-xmark", "fa-bars");
    });
  });
}

// ===== 2. DARK MODE =====
const darkToggle = document.getElementById("darkToggle");

if (darkToggle) {
  darkToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    darkToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  });
}

// ===== 3. FILTER PENGALAMAN - CUMA 1x, JANGAN DUPLIKAT =====
function filterExp(cat, btn) {
  document.querySelectorAll(".exp-filter button").forEach((b) => {
    b.classList.remove("active");
  });
  if (btn) btn.classList.add("active");

  document.querySelectorAll(".exp-card").forEach((card) => {
    card.style.display =
      cat === "all" || card.dataset.cat === cat ? "block" : "none";
  });
}

// ===== 4. MODAL PENGALAMAN =====
const modal = document.getElementById("expModal");
const modalImg = document.getElementById("modalImg");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalDate = document.getElementById("modalDate");
const modalDesc = document.getElementById("modalDesc");
const modalClose = document.getElementById("modalClose");

function tutupModal() {
  if (!modal) return;
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

if (modal) {
  document.querySelectorAll(".exp-card").forEach((card) => {
    const img = card.querySelector("img");
    const btn = card.querySelector(".lihat-btn");
    const tagEl = card.querySelector(".exp-tag");
    const titleEl = card.querySelector("h3");
    const dateEl = card.querySelector(".exp-date");
    const descEl = card.querySelector("p");

    const bukaModal = () => {
      if (img) {
        modalImg.src = img.src;
        modalImg.alt = img.alt;
      }
      if (tagEl) {
        modalTag.textContent = tagEl.textContent;
        modalTag.className = "exp-tag " + (tagEl.classList[1] || "");
      }
      if (titleEl) modalTitle.textContent = titleEl.textContent;
      if (dateEl) modalDate.innerHTML = dateEl.innerHTML;
      if (descEl) modalDesc.textContent = descEl.textContent;

      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    };

    if (img) img.addEventListener("click", bukaModal);
    if (btn) btn.addEventListener("click", bukaModal);
  });

  if (modalClose) modalClose.addEventListener("click", tutupModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) tutupModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") tutupModal();
  });
}
