function filterImages(category) {
  document.querySelectorAll(".gallery img").forEach(img => {
    img.style.display =
      (category === "all" || img.classList.contains(category)) ? "block" : "none";
  });

  // highlight active button
  document.querySelectorAll(".buttons button").forEach(btn => {
    btn.classList.remove("active");
    if (btn.textContent.toLowerCase() === category ||
       (btn.textContent === "All" && category === "all")) {
      btn.classList.add("active");
    }
  });
}

function openModal(img) {
  document.getElementById("modalImg").src       = img.src;
  document.getElementById("modalTitle").innerText    = img.dataset.title    || "Photo";
  document.getElementById("modalDesc").innerText     = img.dataset.desc     || "";
  document.getElementById("modalCategory").innerText = img.dataset.category || "";
  document.getElementById("modal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal").classList.remove("open");
  document.body.style.overflow = "";
}

// Close modal on backdrop click
document.getElementById("modal").addEventListener("click", function(e) {
  if (e.target === this) closeModal();
});

// Close on Escape key
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") closeModal();
});