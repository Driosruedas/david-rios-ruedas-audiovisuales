// El contenido está en index.html para que los buscadores lo lean directamente.
// Este archivo solo añade el comportamiento.

const COPY_ALLOWED = '[data-copy-ok]'

const isInsideCopyAllowed = (node) => {
  const element = node && (node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement)
  return Boolean(element && element.closest(COPY_ALLOWED))
}

const selectionIsCopyAllowed = () => {
  const selection = window.getSelection()
  if (!selection || selection.isCollapsed) return false
  return isInsideCopyAllowed(selection.anchorNode) && isInsideCopyAllowed(selection.focusNode)
}

// Solo se puede copiar el email. Imágenes y textos no se pueden copiar, arrastrar ni guardar
// desde la página (no impide capturas de pantalla ni herramientas de desarrollador).
const protectContent = () => {
  document.querySelectorAll('img').forEach((img) => {
    img.draggable = false
    img.setAttribute('decoding', 'async')
    if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy')
  })

  document.addEventListener('contextmenu', (event) => {
    if (!isInsideCopyAllowed(event.target)) event.preventDefault()
  })

  document.addEventListener('dragstart', (event) => {
    event.preventDefault()
  })

  document.addEventListener('selectstart', (event) => {
    if (!isInsideCopyAllowed(event.target)) event.preventDefault()
  })

  const blockCopy = (event) => {
    if (!selectionIsCopyAllowed()) event.preventDefault()
  }
  document.addEventListener('copy', blockCopy)
  document.addEventListener('cut', blockCopy)

  document.addEventListener('keydown', (event) => {
    if (!(event.ctrlKey || event.metaKey)) return
    const key = event.key.toLowerCase()
    if (['s', 'p', 'u'].includes(key)) event.preventDefault()
    if ((key === 'c' || key === 'x') && !selectionIsCopyAllowed()) event.preventDefault()
  })

  document.querySelectorAll('[data-copy-email]').forEach((button) => {
    const label = button.textContent
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copyEmail)
        button.textContent = 'Email copiado'
      } catch {
        const link = document.querySelector(`${COPY_ALLOWED}`)
        const range = document.createRange()
        range.selectNodeContents(link)
        window.getSelection().removeAllRanges()
        window.getSelection().addRange(range)
        button.textContent = 'Pulsa Ctrl+C'
      }
      setTimeout(() => { button.textContent = label }, 2000)
    })
  })
}

// Las miniaturas cargan el vídeo solo al pulsarlas: la página carga más rápido.
// data-video: vídeo propio, se reproduce con un solo clic. data-embed: reproductor de YouTube.
const setupVideoThumbs = () => {
  document.querySelectorAll('.video-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      if (thumb.dataset.video) {
        const video = document.createElement('video')
        video.src = thumb.dataset.video
        video.poster = thumb.querySelector('img').src
        video.title = thumb.dataset.title
        video.controls = true
        video.playsInline = true
        video.preload = 'auto'
        video.setAttribute('controlslist', 'nodownload')
        thumb.replaceWith(video)
        video.play().catch(() => {})
        return
      }

      const iframe = document.createElement('iframe')
      iframe.src = thumb.dataset.embed
      iframe.title = thumb.dataset.title
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
      iframe.referrerPolicy = 'strict-origin-when-cross-origin'
      iframe.allowFullscreen = true
      thumb.replaceWith(iframe)
      iframe.focus()
    })
  })
}

const shuffleSlides = (track) => {
  const slides = [...track.children]
  for (let index = slides.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
      ;[slides[index], slides[randomIndex]] = [slides[randomIndex], slides[index]]
  }
  slides.forEach((slide) => track.appendChild(slide))
}

const root = document.documentElement
const progress = document.querySelector('.reading-progress span')
const backTop = document.querySelector('#back-top')
const mobileNav = document.querySelector('#mobile-nav')

// El menú está una sola vez en el HTML (enlaces sin duplicar para los buscadores);
// el de móvil se copia del de escritorio.
document.querySelectorAll('.desktop-nav a').forEach((link) => mobileNav.appendChild(link.cloneNode(true)))
const photoModal = document.querySelector('#photo-modal')
const photoModalImage = photoModal.querySelector('img')

protectContent()
setupVideoThumbs()

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear())
})

const openPhotoModal = (src, alt) => {
  photoModalImage.src = src
  photoModalImage.alt = alt
  photoModal.classList.add('is-open')
  photoModal.setAttribute('aria-hidden', 'false')
}

const closePhotoModal = () => {
  photoModal.classList.remove('is-open')
  photoModal.setAttribute('aria-hidden', 'true')
}

const carousel = document.querySelector('[data-carousel]')

if (carousel) {
  const track = carousel.querySelector('.carousel-track')
  shuffleSlides(track)
  const slides = [...carousel.querySelectorAll('.carousel-slide')]
  const currentLabel = carousel.querySelector('[data-slide-current]')
  carousel.querySelector('[data-slide-total]').textContent = String(slides.length)
  const previousButton = carousel.querySelector('.is-prev')
  const nextButton = carousel.querySelector('.is-next')
  const expandButton = carousel.querySelector('.carousel-expand')
  let currentIndex = Math.floor(Math.random() * slides.length)
  let autoAdvanceTimer = null

  const updateCarousel = () => {
    track.style.transform = `translateX(-${currentIndex * 100}%)`
    slides.forEach((slide, index) => slide.classList.toggle('is-active', index === currentIndex))
    currentLabel.textContent = String(currentIndex + 1)
  }

  const restartAutoAdvance = () => {
    clearInterval(autoAdvanceTimer)
    autoAdvanceTimer = setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length
      updateCarousel()
    }, 4500)
  }

  previousButton.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length
    updateCarousel()
    restartAutoAdvance()
  })

  nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length
    updateCarousel()
    restartAutoAdvance()
  })

  slides.forEach((slide) => {
    slide.addEventListener('click', () => {
      const { image, alt } = slide.dataset
      openPhotoModal(image, alt)
      clearInterval(autoAdvanceTimer)
    })
  })

  expandButton.addEventListener('click', () => {
    const { image, alt } = slides[currentIndex].dataset
    openPhotoModal(image, alt)
    clearInterval(autoAdvanceTimer)
  })

  updateCarousel()
  restartAutoAdvance()
}

// Fotogramas de las páginas por especialidad: se amplían al pulsarlos.
document.querySelectorAll('.still-button').forEach((button) => {
  button.addEventListener('click', () => openPhotoModal(button.dataset.image, button.dataset.alt))
})

photoModal.addEventListener('click', (event) => {
  if (event.target.matches('[data-close-modal]') || event.target.matches('.photo-modal__close')) {
    closePhotoModal()
  }
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && photoModal.classList.contains('is-open')) {
    closePhotoModal()
  }
})

window.addEventListener('scroll', () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`
  backTop.classList.toggle('is-visible', window.scrollY > 500)
}, { passive: true })

document.querySelector('#theme-toggle').addEventListener('click', () => {
  const dark = root.classList.toggle('dark-theme')
  document.querySelector('#theme-toggle').textContent = dark ? '☾' : '☼'
  document.querySelector('#theme-toggle').setAttribute('aria-label', dark ? 'Activar tema claro' : 'Activar tema oscuro')
})

document.querySelector('#menu-toggle').addEventListener('click', (event) => {
  const open = mobileNav.classList.toggle('is-open')
  event.currentTarget.setAttribute('aria-expanded', String(open))
})

document.querySelectorAll('.mobile-nav a').forEach((link) => link.addEventListener('click', () => {
  mobileNav.classList.remove('is-open')
  document.querySelector('#menu-toggle').setAttribute('aria-expanded', 'false')
}))

backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible')
  })
}, { threshold: 0.14 })
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))

// Estadísticas de uso con GoatCounter (sin cookies). Cada acción se anota como «evento»
// en el panel: davidriosruedas.goatcounter.com. Si el contador no ha cargado o está
// bloqueado, no se anota nada y la web funciona igual.
const trackEvent = (name, title, tries = 0) => {
  if (window.goatcounter && typeof window.goatcounter.count === 'function') {
    window.goatcounter.count({ path: name, title: title || name, event: true })
  } else if (tries < 10) {
    // El contador carga en segundo plano: se reintenta durante unos segundos.
    setTimeout(() => trackEvent(name, title, tries + 1), 1000)
  }
}

const slug = (text) => text
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  .slice(0, 60)

// Zona de la página donde está el enlace (para saber qué botón de LinkedIn se usa más).
const zoneOf = (element) => {
  if (element.closest('.mobile-nav')) return 'menu-movil'
  if (element.closest('.site-header, header')) return 'cabecera'
  if (element.closest('.photo-modal')) return 'foto-ampliada'
  if (element.closest('.site-footer')) return 'pie'
  const section = element.closest('section[id]')
  return section ? section.id : 'pagina'
}

// Fase de captura: se anota antes de que la miniatura se sustituya por el vídeo.
document.addEventListener('click', (event) => {
  const target = event.target.closest('a, button')
  if (!target) return

  if (target.matches('.video-thumb')) {
    trackEvent(`video/${slug(target.dataset.title || 'sin-titulo')}`, `Vídeo: ${target.dataset.title}`)
  } else if (target.matches('[data-copy-email]')) {
    trackEvent('contacto/copiar-email', 'Contacto: copiar email')
  } else if (target.matches('.carousel-slide, .carousel-expand, .still-button')) {
    trackEvent('fotos/ampliar', 'Fotos: ampliar fotografía')
  } else if (target.tagName === 'A') {
    const href = target.getAttribute('href') || ''
    if (href.endsWith('.pdf')) trackEvent(`cv/descarga-${zoneOf(target)}`, 'CV: descarga')
    else if (href.startsWith('mailto:')) trackEvent('contacto/email', 'Contacto: abrir email')
    else if (href.startsWith('tel:')) trackEvent('contacto/telefono', 'Contacto: llamar')
    else if (href.includes('linkedin.com')) trackEvent(`linkedin/${zoneOf(target)}`, `LinkedIn (${zoneOf(target)})`)
    else if (href.includes('youtube.com')) trackEvent(`youtube/${slug(href.split('@')[1] || href)}`, 'Canal de YouTube de una placa')
    else if (href.startsWith('#')) {
      // Menú y enlaces internos: desde qué zona y hacia qué sección.
      const destino = href.slice(1) || 'inicio'
      trackEvent(`navegacion/${zoneOf(target)}-a-${slug(destino)}`, `Navegación: de ${zoneOf(target)} a ${destino}`)
    } else if (href.startsWith('./') || href.startsWith('../')) {
      // Enlaces entre la portada y las páginas por especialidad.
      const destino = slug(href) || 'portfolio'
      trackEvent(`navegacion/${zoneOf(target)}-a-${destino}`, `Navegación: de ${zoneOf(target)} a ${destino}`)
    } else {
      let host = href
      try { host = new URL(href, window.location.href).hostname } catch { /* se usa el enlace tal cual */ }
      trackEvent(`enlace/${slug(host)}`, `Enlace externo: ${host}`)
    }
  } else {
    // Resto de botones: tema, menú, volver arriba, flechas de fotos, cerrar foto…
    const names = { 'theme-toggle': 'cambiar-tema', 'menu-toggle': 'abrir-menu-movil', 'back-top': 'volver-arriba' }
    const label = target.getAttribute('aria-label') || target.textContent.trim() || 'sin-nombre'
    const name = names[target.id] || slug(label)
    trackEvent(`boton/${name}`, `Botón: ${names[target.id] || label}`)
  }
}, true)

// Vídeo principal de las páginas por especialidad: se anota la primera reproducción.
document.querySelectorAll('.case-video').forEach((video) => {
  video.addEventListener('play', () => trackEvent(`video/${slug(video.dataset.title)}`, `Vídeo: ${video.dataset.title}`), { once: true })
})

// Email copiado a mano (seleccionando el texto), sin usar el botón «Copiar email».
document.addEventListener('copy', () => {
  if (selectionIsCopyAllowed()) trackEvent('contacto/copiar-email-a-mano', 'Contacto: email copiado a mano')
})

// Hasta dónde baja cada visitante: cada sección se anota una vez por visita.
// Cuenta como vista cuando su parte de arriba llega al 60 % de la altura de la pantalla.
let pendingSections = [...document.querySelectorAll('main section[id]')].filter((section) => section.id !== 'inicio')
let sectionCheckQueued = false
const checkSections = () => {
  sectionCheckQueued = false
  // Al llegar al final de la página cuenta todo lo que esté a la vista, aunque sea corto.
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
  const limit = atBottom ? window.innerHeight : window.innerHeight * 0.6
  pendingSections = pendingSections.filter((section) => {
    if (section.getBoundingClientRect().top > limit) return true
    trackEvent(`seccion/${section.id}`, `Sección vista: ${section.id}`)
    return false
  })
  if (!pendingSections.length) window.removeEventListener('scroll', queueSectionCheck)
}
const queueSectionCheck = () => {
  if (sectionCheckQueued) return
  sectionCheckQueued = true
  setTimeout(checkSections, 250)
}
window.addEventListener('scroll', queueSectionCheck, { passive: true })
window.addEventListener('load', checkSections)
