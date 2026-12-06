/* Élysée Run — Script Vanilla JS (0 dépendance, 0 cookie, 0 tracking) */
(function () {
  "use strict";

  // Menu burger mobile
  const toggleBtn = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Modale d'aperçu des costumes
  const modal = document.getElementById("costume-modal");
  if (!modal) return;

  const modalImg = document.getElementById("modal-img");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalPrice = document.getElementById("modal-price");
  const closeBtn = modal.querySelector(".modal-close");

  function openModal(card) {
    modalImg.src = card.dataset.img || "";
    modalImg.alt = card.dataset.name || "Costume Élysée Run";
    modalTitle.textContent = card.dataset.name || "";
    modalDesc.textContent = card.dataset.desc || "";
    modalPrice.textContent = "Déblocable gratuitement en jeu : " + (card.dataset.price || "");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    closeBtn.focus();
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".costume-card").forEach(function (card) {
    card.addEventListener("click", function () {
      openModal(card);
    });
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });
})();
