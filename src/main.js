import './style.css'

// Testimonials Data
const testimonials = [
  {
    text: `"Daniel was a real pleasure to work with and we look forward to working with him again. He's definitely the kind of designer you can trust with a project from start to finish."`,
    rating: '5.0 Rating',
    stars: 5
  },
  {
    text: `"Daniel's front-end capabilities are outstanding. He brought our complex dashboard mocks to life with clean, responsive, and blazing-fast code. An exceptional engineering partner!"`,
    rating: '5.0 Rating',
    stars: 5
  },
  {
    text: `"A top-tier designer who understands code! Daniel communicates clearly, refines UX gaps pro-actively, and delivers absolute pixel perfection. We will definitely hire him again."`,
    rating: '4.9 Rating',
    stars: 5
  }
]

document.addEventListener('DOMContentLoaded', () => {
  // Testimonial Toggle Logic
  const testimonialText = document.getElementById('testimonial-text')
  const testimonialStars = document.getElementById('testimonial-stars')
  const userTabs = document.querySelectorAll('.testimonial-user-tab')

  userTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs
      userTabs.forEach(t => t.classList.remove('active'))
      // Add active class to clicked tab
      tab.classList.add('active')

      // Get index from dataset
      const index = parseInt(tab.dataset.index, 10)
      const data = testimonials[index]

      // Fade out quote and swap text, then fade back in
      testimonialText.style.opacity = 0
      setTimeout(() => {
        testimonialText.textContent = data.text
        
        // Render Stars
        let starsHTML = ''
        for (let i = 0; i < data.stars; i++) {
          starsHTML += '<span class="star">★</span> '
        }
        starsHTML += `<span class="rating-text">${data.rating}</span>`
        testimonialStars.innerHTML = starsHTML
        
        testimonialText.style.opacity = 1
      }, 200)
    })
  })

  // Service Cards Active Toggle
  const serviceCards = document.querySelectorAll('.service-card')
  serviceCards.forEach((card) => {
    card.addEventListener('click', () => {
      serviceCards.forEach(c => c.classList.remove('active'))
      card.classList.add('active')
    })
  })

  // Header Scroll Behavior
  const header = document.querySelector('.header')
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled')
    } else {
      header.classList.remove('scrolled')
    }
  })

  // Scroll Animations (Intersection Observer)
  const scrollTriggers = document.querySelectorAll('.scroll-trigger')
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  }

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        // Once visible, stop tracking
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  scrollTriggers.forEach(trigger => {
    observer.observe(trigger)
  })

  // Active Navigation Highlighting on Scroll
  const navLinks = document.querySelectorAll('.nav-link')
  const sections = document.querySelectorAll('section[id]')

  window.addEventListener('scroll', () => {
    let currentId = ''
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120
      const sectionHeight = section.offsetHeight
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id')
      }
    })

    if (currentId) {
      navLinks.forEach(link => {
        link.classList.remove('active')
        if (link.getAttribute('href') === `#${currentId}`) {
          link.classList.add('active')
        }
      })
    }
  })

  // Typewriter Animation
  const typewriterText = "Show me the code."
  const typewriterElement = document.getElementById('typewriter')
  let charIndex = 0

  function type() {
    if (charIndex < typewriterText.length) {
      typewriterElement.textContent += typewriterText.charAt(charIndex)
      charIndex++
      const delay = Math.random() * (130 - 70) + 70 // human-like variance
      setTimeout(type, delay)
    }
  }
  
  // Start typewriter after 800ms delay
  setTimeout(type, 800)

  // Mouse Parallax for Floating Tech Badges
  const heroSection = document.getElementById('hero')
  const floatyBadges = [
    { el: document.querySelector('.badge-angular'), speedX: -0.05, speedY: -0.03 },
    { el: document.querySelector('.badge-node'), speedX: 0.04, speedY: 0.02 },
    { el: document.querySelector('.badge-react'), speedX: -0.03, speedY: -0.04 }
  ]

  if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      
      const mouseX = e.clientX - centerX
      const mouseY = e.clientY - centerY

      floatyBadges.forEach(badge => {
        if (badge.el) {
          const moveX = mouseX * badge.speedX
          const moveY = mouseY * badge.speedY
          badge.el.style.setProperty('--tx', `${moveX}px`)
          badge.el.style.setProperty('--ty', `${moveY}px`)
        }
      })
    })

    heroSection.addEventListener('mouseleave', () => {
      floatyBadges.forEach(badge => {
        if (badge.el) {
          // Smoothly clear CSS custom properties with transition
          badge.el.style.transition = 'all 0.5s ease-out'
          badge.el.style.removeProperty('--tx')
          badge.el.style.removeProperty('--ty')
          setTimeout(() => {
            badge.el.style.transition = ''
          }, 500)
        }
      })
    })
  }
})
