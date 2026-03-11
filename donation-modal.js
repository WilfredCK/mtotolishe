document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("donation-modal");
  const btn = document.getElementById("donate-btn");
  const span = modal?.querySelector(".close");
  const modalContent = modal?.querySelector(".modal-content");

  if (!btn || !modal || !modalContent) return;

  btn.addEventListener("click", function (e) {
    e.preventDefault();
    modal.style.display = "block";

    // trigger animation
    modalContent.classList.add("reveal", "active");
  });

  span.addEventListener("click", function () {
    modal.style.display = "none";

    // reset animation
    modalContent.classList.remove("active");
  });

  window.addEventListener("click", function (event) {
    if (event.target === modal) {
      modal.style.display = "none";
      modalContent.classList.remove("active");
    }
  });
});
