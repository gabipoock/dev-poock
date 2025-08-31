// Mobile menu toggle
const mobileMenu = document.getElementById("mobileMenu")
const navLinks = document.getElementById("navLinks")

mobileMenu.addEventListener("click", () => {
  navLinks.classList.toggle("active")
  mobileMenu.classList.toggle("active")
})

// Close mobile menu when clicking on a link
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("active")
    mobileMenu.classList.remove("active")
  }
})

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Header background on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector("header")
  if (window.scrollY > 100) {
    header.style.background = "rgba(0, 0, 0, 0.98)"
  } else {
    header.style.background = "rgba(0, 0, 0, 0.95)"
  }
})

// Portfolio Modal Functions
function openModal(button) {
  const portfolioItem = button.closest(".portfolio-item")
  const img = portfolioItem.querySelector("img")
  const title = portfolioItem.querySelector("h3").textContent
  const tech = portfolioItem.querySelector("p").textContent

  const modal = document.getElementById("portfolioModal")
  const modalImg = document.getElementById("modalImage")
  const modalTitle = document.getElementById("modalTitle")
  const modalTech = document.getElementById("modalTech")

  modal.style.display = "block"
  modalImg.src = img.src
  modalImg.alt = img.alt
  modalTitle.textContent = title
  modalTech.textContent = tech

  // Prevent body scroll when modal is open
  document.body.style.overflow = "hidden"
}

function closeModal() {
  const modal = document.getElementById("portfolioModal")
  modal.style.display = "none"

  // Restore body scroll
  document.body.style.overflow = "auto"
}

// Close modal when clicking outside of it
window.addEventListener("click", (event) => {
  const modal = document.getElementById("portfolioModal")
  if (event.target === modal) {
    closeModal()
  }
})

// Close modal with Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal()
  }
})

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe elements for animation
document
  .querySelectorAll(".service-card, .ebook-card, .about-text, .about-image, .portfolio-item, .final-cta")
  .forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })
