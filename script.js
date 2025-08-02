document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle")
    const navMenu = document.querySelector(".nav-menu")
  
    if (menuToggle && navMenu) {
      menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open")
        menuToggle.classList.toggle("open")
        // Toggle aria-expanded for accessibility
        const isExpanded = menuToggle.classList.contains("open")
        menuToggle.setAttribute("aria-expanded", isExpanded)
      })
    }
  
    // Close mobile menu when a nav link is clicked (optional, for single-page apps or smooth transitions)
    navMenu.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (navMenu.classList.contains("open")) {
          navMenu.classList.remove("open")
          menuToggle.classList.remove("open")
          menuToggle.setAttribute("aria-expanded", false)
        }
      })
    })
  
    // Basic form submission prevention for demo purposes
    document.querySelectorAll("form").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault() // Prevent actual form submission
        alert("Form submitted! (This is a frontend-only demo)")
        // In a real application, you would send data to a backend here.
        // For login/signup, you might redirect to the dashboard.
        // Example:
        // if (form.closest(".form-card")) {
        //   if (form.action.includes("login.html")) {
        //     window.location.href = 'dashboard.html';
        //   } else if (form.action.includes("signup.html")) {
        //     window.location.href = 'bvn-nin.html'; // Or dashboard directly
        //   }
        // }
      })
    })
  })
  