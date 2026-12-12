const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");
const setMenu = (open) => {
  links.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.innerHTML = open ? "&#10005;" : "&#9776;";
};
if (toggle && links) {
  toggle.addEventListener("click", () => {
    setMenu(!links.classList.contains("open"));
  });
  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 720 && links.classList.contains("open")) {
      setMenu(false);
    }
  });
}

const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const body = [
      `Name: ${d.get("name")}`,
      `Phone: ${d.get("phone")}`,
      `Service: ${d.get("service")}`,
      "",
      d.get("message"),
    ].join("\n");
    const subject = `Enquiry from ${d.get("name")} - ${d.get("service")}`;
    const msg = document.querySelector(".form-msg");
    msg.style.display = "block";
    msg.textContent = "Thank you! Your email app will open to send the enquiry.";
    window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.reset();
  });
}
