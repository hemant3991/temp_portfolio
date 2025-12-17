// 3D Background Animation
const canvas = document.getElementById("bg-canvas")
const ctx = canvas.getContext("2d")

let width, height
let particles = []
let mouseX = 0
let mouseY = 0

function resize() {
  width = canvas.width = window.innerWidth
  height = canvas.height = window.innerHeight
}

class Particle {
  constructor() {
    this.x = Math.random() * width
    this.y = Math.random() * height
    this.z = Math.random() * 2000
    this.vx = (Math.random() - 0.5) * 0.5
    this.vy = (Math.random() - 0.5) * 0.5
    this.radius = Math.random() * 2 + 1
  }

  update() {
    this.x += this.vx + (mouseX - width / 2) * 0.00005
    this.y += this.vy + (mouseY - height / 2) * 0.00005

    if (this.x < 0 || this.x > width) this.vx *= -1
    if (this.y < 0 || this.y > height) this.vy *= -1

    this.z -= 2
    if (this.z <= 0) {
      this.z = 2000
      this.x = Math.random() * width
      this.y = Math.random() * height
    }
  }

  draw() {
    const scale = 1000 / (1000 + this.z)
    const x = (this.x - width / 2) * scale + width / 2
    const y = (this.y - height / 2) * scale + height / 2
    const radius = this.radius * scale
    const opacity = 1 - this.z / 2000

    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(74, 144, 226, ${opacity * 0.6})`
    ctx.fill()

    // Connect nearby particles
    particles.forEach((particle) => {
      const dx = x - ((particle.x - width / 2) * (1000 / (1000 + particle.z)) + width / 2)
      const dy = y - ((particle.y - height / 2) * (1000 / (1000 + particle.z)) + height / 2)
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance < 100) {
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(
          (particle.x - width / 2) * (1000 / (1000 + particle.z)) + width / 2,
          (particle.y - height / 2) * (1000 / (1000 + particle.z)) + height / 2,
        )
        ctx.strokeStyle = `rgba(74, 144, 226, ${(1 - distance / 100) * opacity * 0.2})`
        ctx.lineWidth = 0.5
        ctx.stroke()
      }
    })
  }
}

function init() {
  resize()
  particles = []
  for (let i = 0; i < 150; i++) {
    particles.push(new Particle())
  }
}

function animate() {
  ctx.fillStyle = "rgba(10, 14, 39, 0.1)"
  ctx.fillRect(0, 0, width, height)

  particles.forEach((particle) => {
    particle.update()
    particle.draw()
  })

  requestAnimationFrame(animate)
}

// Mouse tracking
document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX
  mouseY = e.clientY
})

window.addEventListener("resize", resize)

init()
animate()

// Smooth scrolling for navigation links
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

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Animate elements on scroll
document.querySelectorAll(".skill-card, .project-card, .about-content, .contact-content").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(30px)"
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(el)
})

// Form submission handler
document.querySelector(".contact-form").addEventListener("submit", function (e) {
  e.preventDefault()

  // Get form values
  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const message = document.getElementById("message").value

  // Simple validation
  if (name && email && message) {
    alert("Thank you for your message! I'll get back to you soon.")
    this.reset()
  } else {
    alert("Please fill in all fields.")
  }
})

// Add active class to navigation on scroll
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section")
  const navLinks = document.querySelectorAll(".nav-link")

  let current = ""
  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id")
    }
  })

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active")
    }
  })
})

// 3D tilt effect for project cards
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = (y - centerY) / 20
    const rotateY = (centerX - x) / 20

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`
  })

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateY(0)"
  })
})

// Parallax effect for scroll indicator
window.addEventListener("scroll", () => {
  const scrollIndicator = document.querySelector(".scroll-indicator")
  if (scrollIndicator) {
    const scrolled = window.scrollY
    scrollIndicator.style.opacity = Math.max(0, 1 - scrolled / 300)
  }
})
