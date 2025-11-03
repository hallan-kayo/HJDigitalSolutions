// ===== MENU MOBILE =====
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ===== ROLAGEM SUAVE =====
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// ===== CARROSSEL =====
const track = document.getElementById("carousel-track");
const prevBtn = document.getElementById("prev-slide");
const nextBtn = document.getElementById("next-slide");

let position = 0;

nextBtn.addEventListener("click", () => {
  const slideWidth = track.children[0].offsetWidth + 24; // inclui o gap
  const maxPosition = (track.children.length - 1) * slideWidth * -1;
  position -= slideWidth;
  if (position < maxPosition) position = 0;
  track.style.transform = `translateX(${position}px)`;
});

prevBtn.addEventListener("click", () => {
  const slideWidth = track.children[0].offsetWidth + 24;
  const maxPosition = (track.children.length - 1) * slideWidth * -1;
  position += slideWidth;
  if (position > 0) position = maxPosition;
  track.style.transform = `translateX(${position}px)`;
});

// ===== FORMULÁRIO =====
const form = document.getElementById("contact-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const projectType = document.getElementById("projectType").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !projectType || !message) {
    alert("Por favor, preencha todos os campos obrigatórios.");
    return;
  }

  // Apenas simula o envio (poderia ser integrado com EmailJS ou backend)
  localStorage.setItem("lastMessage", JSON.stringify({ name, email, projectType, message }));

  alert("Mensagem enviada com sucesso! Entraremos em contato em breve.");
  form.reset();
});
