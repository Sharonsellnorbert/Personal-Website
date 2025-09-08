
document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", function (e) {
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

  
  function updateActiveNav() {
    const sections = document.querySelectorAll(".section")
    const navLinks = document.querySelectorAll(".nav-link")

    let current = ""
    sections.forEach((section) => {
      const sectionTop = section.offsetTop
      const sectionHeight = section.clientHeight
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute("id")
      }
    })

    navLinks.forEach((link) => {
      link.classList.remove("active")
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active")
      }
    })
  }

  
  function handleNavbarScroll() {
    const navbar = document.getElementById("navbar")
    if (window.scrollY > 100) {
      navbar.classList.add("scrolled")
    } else {
      navbar.classList.remove("scrolled")
    }
  }

  function animateOnScroll() {
    const elements = document.querySelectorAll(".animate-on-scroll")
    elements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top
      const elementVisible = 150

      if (elementTop < window.innerHeight - elementVisible) {
        element.classList.add("visible")
      }
    })
  }

  function animateSkillBars() {
    const skillItems = document.querySelectorAll(".skill-item")
    skillItems.forEach((item) => {
      const skillTop = item.getBoundingClientRect().top
      if (skillTop < window.innerHeight - 100 && !item.classList.contains("animated")) {
        const skillLevel = item.getAttribute("data-skill")
        const progressBar = item.querySelector(".skill-progress")

        setTimeout(() => {
          progressBar.style.width = skillLevel + "%"
        }, 200)

        item.classList.add("animated")
      }
    })
  }


  function typeWriter() {
    const text = "Sharon Sell Norbert"
    const element = document.querySelector(".typing-animation")
    let i = 0

    element.textContent = ""

    function type() {
      if (i < text.length) {
        element.textContent += text.charAt(i)
        i++
        setTimeout(type, 100)
      }
    }

    setTimeout(type, 1000)
  }


  function setupContactInteractions() {
    const contactItems = document.querySelectorAll(".contact-item")
    contactItems.forEach((item) => {
      item.addEventListener("click", function () {
        const text = this.textContent.trim()

        if (text.includes("@")) {
          // Email
          window.location.href = `mailto:${text.split(" ")[1]}`
        } else if (text.includes("8129826066")) {
          // Phone
          window.location.href = `tel:${text.split(" ")[1]}`
        } else {
          // Location - could open maps
          console.log("Location clicked:", text)
        }
      })
    })
  }


  function handleParallax() {
    const header = document.querySelector("header")
    const scrolled = window.pageYOffset
    const rate = scrolled * -0.5

    if (header) {
      header.style.transform = `translateY(${rate}px)`
    }
  }


  function setupCardHoverEffects() {
    const cards = document.querySelectorAll(".education-item, .experience-item, .project-card, .interest-item")

    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        const centerX = rect.width / 2
        const centerY = rect.height / 2

        const rotateX = (y - centerY) / 10
        const rotateY = (centerX - x) / 10

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`
      })

      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateY(0)"
      })
    })
  }

  
  typeWriter()
  setupContactInteractions()
  setupCardHoverEffects()


  window.addEventListener("scroll", () => {
    updateActiveNav()
    handleNavbarScroll()
    animateOnScroll()
    animateSkillBars()
    handleParallax()
  })


  updateActiveNav()
  animateOnScroll()


  document.body.style.opacity = "0"
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease-in-out"
    document.body.style.opacity = "1"
  }, 100)
})
