// Navbar color change on scroll
window.addEventListener("scroll", function() {
  let navbar = document.querySelector(".navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// Back to top button (optional)
let btn = document.createElement("button");
btn.innerText = "↑";
btn.id = "backToTop";
btn.style.cssText = "position:fixed;bottom:20px;right:20px;display:none;padding:10px 15px;border:none;border-radius:50%;background:#007bff;color:#fff;font-size:18px;cursor:pointer;";
document.body.appendChild(btn);

window.addEventListener("scroll", function() {
  btn.style.display = window.scrollY > 300 ? "block" : "none";
});

btn.addEventListener("click", function() {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
