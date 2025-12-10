// JavaScript source code
// Mobile Navigation Toggle
document.getElementById("menu-btn").addEventListener("click", () => {
    document.getElementById("mobile-nav").classList.toggle("hidden");
});

// Color Change Interaction
function changeColor(c) {
    document.getElementById("color-box").style.background = c;
}
