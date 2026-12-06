document.addEventListener("DOMContentLoaded", () => {
  const veilleParts = document.querySelectorAll(".veille-part");
  const toggleAllBtn = document.getElementById("toggle-all-veille");

  const syncToggleLabel = () => {
    if (!toggleAllBtn || veilleParts.length === 0) return;
    const allOpen = Array.from(veilleParts).every((part) => part.classList.contains("open"));
    toggleAllBtn.textContent = allOpen ? "Tout replier" : "Tout déplier";
  };

  veilleParts.forEach((part) => {
    const btn = part.querySelector(".veille-part-btn");
    const symbol = part.querySelector(".veille-symbol");

    if (!btn) return;

    btn.addEventListener("click", () => {
      const isOpen = part.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      if (symbol) symbol.textContent = isOpen ? "−" : "+";
      syncToggleLabel();
    });
  });

  if (toggleAllBtn) {
    syncToggleLabel();

    toggleAllBtn.addEventListener("click", () => {
      const shouldOpen = Array.from(veilleParts).some((part) => !part.classList.contains("open"));

      veilleParts.forEach((part) => {
        const btn = part.querySelector(".veille-part-btn");
        const symbol = part.querySelector(".veille-symbol");

        part.classList.toggle("open", shouldOpen);
        if (btn) btn.setAttribute("aria-expanded", String(shouldOpen));
        if (symbol) symbol.textContent = shouldOpen ? "−" : "+";
      });

      syncToggleLabel();
    });
  }

  // Agrandissement des photos au clic
  const modal = document.getElementById("photo-modal");
  const modalImg = document.getElementById("photo-modal-img");
  const modalLabel = document.getElementById("photo-modal-label");
  const modalClose = document.getElementById("photo-modal-close");
  const images = document.querySelectorAll(".veille-img");

  if (modal && modalImg && modalLabel) {
    images.forEach((img) => {
      img.addEventListener("click", () => {
        modalImg.src = img.getAttribute("src") || "";
        modalImg.alt = img.getAttribute("alt") || "";
        modalLabel.textContent = img.getAttribute("alt") || "";
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
      });
    });

    const closeModal = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    };

    if (modalClose) {
      modalClose.addEventListener("click", closeModal);
    }

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });
  }
});