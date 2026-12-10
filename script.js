let bagCount = 0;
const bagCountElement = document.querySelector("#bagCount");
const toast = document.querySelector("#toast");
const addButtons = document.querySelectorAll(".add-button");
const sampleButton = document.querySelector("#sampleButton");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    bagCount += 1;
    bagCountElement.textContent = bagCount;
    showToast(`${button.dataset.product} added to your bag`);
  });
});

if (sampleButton) {
  sampleButton.addEventListener("click", () => {
    showToast("Sample request opened");
  });
}

const menuButton = document.querySelector(".menu-button");
if (menuButton) {
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    document.querySelector(".nav-links").classList.toggle("open", !expanded);
  });
}
