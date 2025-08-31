// Navigation function
function navigateTo(page) {
  // Add a small delay for the hover effect to be visible
  setTimeout(() => {
    // Remove o alert
    // alert(`Navegando para: ${page}`)

    // Agora vai realmente para a página
    window.location.href = page;
  }, 200)
}


// Add click sound effect (optional)
function playClickSound() {
  // You can add audio feedback here if desired
  const audio = new Audio(
    "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT",
  )
  audio.play().catch(() => {
    // Ignore audio errors in case autoplay is blocked
  })
}

// Add event listeners for enhanced interactions
document.addEventListener("DOMContentLoaded", () => {
  const containers = document.querySelectorAll(".neon-container")

  containers.forEach((container) => {
    // Add mouse enter effect
    container.addEventListener("mouseenter", function () {
      this.style.animation = "pulse 0.5s ease-in-out"
    })

    // Add mouse leave effect
    container.addEventListener("mouseleave", function () {
      this.style.animation = ""
    })

    // Add click effect
    container.addEventListener("click", function () {
      this.style.transform = "scale(0.95)"
      setTimeout(() => {
        this.style.transform = ""
      }, 150)
    })
  })

  // Animate elements on page load
  setTimeout(() => {
    containers.forEach((container, index) => {
      container.style.opacity = "0"
      container.style.transform = "translateY(50px)"

      setTimeout(() => {
        container.style.transition = "all 0.6s ease"
        container.style.opacity = "1"
        container.style.transform = "translateY(0)"
      }, index * 200)
    })
  }, 100)
})

// Add keyboard navigation
document.addEventListener("keydown", (e) => {
  const containers = document.querySelectorAll(".neon-container")
  const focusedElement = document.activeElement

  if (e.key === "Enter" && focusedElement.classList.contains("neon-container")) {
    focusedElement.click()
  }
})

// Make containers focusable for accessibility
document.addEventListener("DOMContentLoaded", () => {
  const containers = document.querySelectorAll(".neon-container")
  containers.forEach((container, index) => {
    container.setAttribute("tabindex", index + 1)
    container.setAttribute("role", "button")
    container.setAttribute("aria-label", `Navegar para página ${index + 1}`)
  })
})
