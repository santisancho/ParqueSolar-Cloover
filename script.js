// ========================================
// PFZ Solar - Landing Page JavaScript
// Parque Fotovoltaico Zárate
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  // Initialize loader first
  initLoader()
})

// ========================================
// Loader
// ========================================
function initLoader() {
  const loader = document.getElementById("loader")
  const progressBar = document.getElementById("loader-progress-bar")
  const percentText = document.getElementById("loader-percent")
  
  let progress = 0
  const duration = 2500 // 2.5 segundos
  const interval = 20 // Actualizar cada 20ms
  const increment = 100 / (duration / interval)
  
  // Prevenir scroll durante la carga
  document.body.style.overflow = "hidden"
  
  const updateProgress = () => {
    progress += increment
    
    // Agregar variacion aleatoria para efecto mas natural
    const displayProgress = Math.min(Math.floor(progress + Math.random() * 2), 100)
    
    progressBar.style.width = `${displayProgress}%`
    percentText.textContent = displayProgress
    
    if (progress < 100) {
      requestAnimationFrame(() => {
        setTimeout(updateProgress, interval)
      })
    } else {
      // Completar carga
      progressBar.style.width = "100%"
      percentText.textContent = "100"
      
      // Esperar un momento y luego ocultar
      setTimeout(() => {
        loader.classList.add("hidden")
        document.body.style.overflow = ""
        
        // Inicializar el resto de la pagina
        initAllModules()
      }, 500)
    }
  }
  
  // Iniciar carga
  setTimeout(updateProgress, 300)
}

function initAllModules() {
  initNavigation()
  initHeroAnimations()
  initScrollAnimations()
  initStatsCounter()
  initGalleryLightbox()
  initSmoothScroll()
  initParallaxEffects()
}

// ========================================
// Hero Animations
// ========================================
function initHeroAnimations() {
  const heroElements = document.querySelectorAll(".hero-animate")
  
  // Animar elementos del hero con delay escalonado
  heroElements.forEach((element) => {
    const delay = Number.parseInt(element.dataset.delay) || 0
    
    setTimeout(() => {
      element.classList.add("visible")
    }, delay + 200)
  })
  
  // Parallax suave en el hero al hacer scroll
  const heroBgImg = document.querySelector(".hero-bg img")
  const heroContent = document.querySelector(".hero-content")
  
  if (heroBgImg && heroContent) {
    window.addEventListener("scroll", () => {
      const scrolled = window.pageYOffset
      const heroHeight = document.querySelector(".hero").offsetHeight
      
      if (scrolled < heroHeight) {
        // Parallax de la imagen de fondo
        heroBgImg.style.transform = `scale(1.05) translateY(${scrolled * 0.3}px)`
        
        // El contenido se desvanece suavemente
        heroContent.style.opacity = 1 - (scrolled / heroHeight) * 1.2
        heroContent.style.transform = `translateY(${scrolled * 0.15}px)`
      }
    })
  }
}

// ========================================
// Navigation
// ========================================
function initNavigation() {
  const navbar = document.getElementById("navbar")
  const navToggle = document.getElementById("nav-toggle")
  const navMenu = document.getElementById("nav-menu")
  const navLinks = document.querySelectorAll(".nav-link")

  // Scroll effect for navbar
  let lastScroll = 0

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset

    if (currentScroll > 100) {
      navbar.classList.add("scrolled")
    } else {
      navbar.classList.remove("scrolled")
    }

    lastScroll = currentScroll
  })

  // Mobile menu toggle
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active")
    navMenu.classList.toggle("active")
    document.body.style.overflow = navMenu.classList.contains("active") ? "hidden" : ""
  })

  // Close menu when clicking a link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("active")
      navMenu.classList.remove("active")
      document.body.style.overflow = ""
    })
  })

  // Active link on scroll
  const sections = document.querySelectorAll("section[id]")

  window.addEventListener("scroll", () => {
    const scrollY = window.pageYOffset

    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight
      const sectionTop = section.offsetTop - 200
      const sectionId = section.getAttribute("id")
      const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`)

      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add("active")
        } else {
          navLink.classList.remove("active")
        }
      }
    })
  })
}

// ========================================
// Scroll Animations
// ========================================
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll(".animate-on-scroll")

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add staggered delay for elements in the same section
        const delay = index * 100
        setTimeout(() => {
          entry.target.classList.add("visible")
        }, delay)
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  animatedElements.forEach((element) => {
    observer.observe(element)
  })
}

// ========================================
// Stats Counter Animation
// ========================================
function initStatsCounter() {
  const statNumbers = document.querySelectorAll(".stat-number")

  const observerOptions = {
    threshold: 0.5,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target)
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  statNumbers.forEach((stat) => {
    observer.observe(stat)
  })
}

function animateCounter(element) {
  const target = Number.parseInt(element.dataset.target)
  const duration = 2000
  const increment = target / (duration / 16)
  let current = 0

  const updateCounter = () => {
    current += increment
    if (current < target) {
      element.textContent = Math.floor(current).toLocaleString()
      requestAnimationFrame(updateCounter)
    } else {
      element.textContent = target.toLocaleString()
    }
  }

  updateCounter()
}

// ========================================
// Gallery Lightbox
// ========================================
function initGalleryLightbox() {
  const lightbox = document.getElementById("lightbox")
  const lightboxImg = document.getElementById("lightbox-img")
  const lightboxCaption = document.getElementById("lightbox-caption")
  const lightboxCurrent = document.getElementById("lightbox-current")
  const lightboxTotal = document.getElementById("lightbox-total")
  const closeBtn = document.querySelector(".lightbox-close")
  const prevBtn = document.querySelector(".lightbox-prev")
  const nextBtn = document.querySelector(".lightbox-next")
  const galleryItems = document.querySelectorAll(".gallery-item")

  let currentIndex = 0
  const images = []

  // Collect gallery images
  galleryItems.forEach((item, index) => {
    const img = item.querySelector("img")
    const caption = item.querySelector(".gallery-caption")
    images.push({
      src: img.src,
      alt: img.alt,
      caption: caption ? caption.textContent : "",
    })

    item.addEventListener("click", () => {
      openLightbox(index)
    })
  })

  lightboxTotal.textContent = images.length

  function openLightbox(index) {
    currentIndex = index
    updateLightbox()
    lightbox.classList.add("active")
    document.body.style.overflow = "hidden"
  }

  function closeLightbox() {
    lightbox.classList.remove("active")
    document.body.style.overflow = ""
  }

  function updateLightbox() {
    const image = images[currentIndex]
    lightboxImg.src = image.src
    lightboxImg.alt = image.alt
    lightboxCaption.textContent = image.caption
    lightboxCurrent.textContent = currentIndex + 1
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % images.length
    updateLightbox()
  }

  function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length
    updateLightbox()
  }

  // Event listeners
  closeBtn.addEventListener("click", closeLightbox)
  nextBtn.addEventListener("click", nextImage)
  prevBtn.addEventListener("click", prevImage)

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox()
    }
  })

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return

    if (e.key === "Escape") closeLightbox()
    if (e.key === "ArrowRight") nextImage()
    if (e.key === "ArrowLeft") prevImage()
  })

  // Touch swipe support
  let touchStartX = 0
  let touchEndX = 0

  lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX
  })

  lightbox.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX
    handleSwipe()
  })

  function handleSwipe() {
    const swipeThreshold = 50
    const diff = touchStartX - touchEndX

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextImage()
      } else {
        prevImage()
      }
    }
  }
}

// ========================================
// Smooth Scroll
// ========================================
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]')

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()
      const targetId = link.getAttribute("href")
      const targetElement = document.querySelector(targetId)

      if (targetElement) {
        const offsetTop = targetElement.offsetTop - 80

        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        })
      }
    })
  })
}

// ========================================
// Parallax Effects
// ========================================
function initParallaxEffects() {
  const heroBg = document.querySelector(".hero-bg img")
  const ctaBg = document.querySelector(".cta-bg img")

  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset

    // Hero parallax
    if (heroBg && scrolled < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrolled * 0.4}px) scale(1.1)`
    }

    // CTA parallax
    if (ctaBg) {
      const ctaSection = document.querySelector(".cta-section")
      const ctaTop = ctaSection.offsetTop
      const ctaHeight = ctaSection.offsetHeight

      if (scrolled > ctaTop - window.innerHeight && scrolled < ctaTop + ctaHeight) {
        const relativeScroll = scrolled - (ctaTop - window.innerHeight)
        ctaBg.style.transform = `translateY(${relativeScroll * 0.2}px) scale(1.1)`
      }
    }
  })
}

// ========================================
// Form Handling
// ========================================
const contactForm = document.getElementById("contact-form")

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form data
    const formData = new FormData(contactForm)
    const data = Object.fromEntries(formData.entries())

    // Simulate form submission
    const submitBtn = contactForm.querySelector('button[type="submit"]')
    const originalText = submitBtn.textContent

    submitBtn.textContent = "Enviando..."
    submitBtn.disabled = true

    setTimeout(() => {
      // Success feedback
      submitBtn.textContent = "¡Mensaje Enviado!"
      submitBtn.style.backgroundColor = "var(--color-complement)"

      // Reset form
      contactForm.reset()

      // Reset button after delay
      setTimeout(() => {
        submitBtn.textContent = originalText
        submitBtn.style.backgroundColor = ""
        submitBtn.disabled = false
      }, 3000)
    }, 1500)
  })
}

// ========================================
// Additional Visual Effects
// ========================================

// Cursor follow effect on gallery items
const galleryItems = document.querySelectorAll(".gallery-item")

galleryItems.forEach((item) => {
  item.addEventListener("mousemove", (e) => {
    const rect = item.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = (y - centerY) / 20
    const rotateY = (centerX - x) / 20

    item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`
  })

  item.addEventListener("mouseleave", () => {
    item.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)"
  })
})

// Value cards hover effect
const valueCards = document.querySelectorAll(".value-card")

valueCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    const number = card.querySelector(".value-number")
    if (number) {
      number.style.transform = "scale(1.1)"
      number.style.opacity = "0.5"
    }
  })

  card.addEventListener("mouseleave", () => {
    const number = card.querySelector(".value-number")
    if (number) {
      number.style.transform = "scale(1)"
      number.style.opacity = "0.3"
    }
  })
})



