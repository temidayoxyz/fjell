import './style.css'

/* ── Fjell — shared header, footer, interactions ── */

const NAV_ITEMS = [
  { key: 'home', label: 'The team', href: 'index.html' },
  { key: 'missions', label: 'Mission log', href: 'missions.html' },
  { key: 'volunteer', label: 'Volunteer', href: 'volunteer.html' },
  { key: 'contact', label: 'Contact', href: 'contact.html' },
]

export function renderHeader(activeKey) {
  const host = document.getElementById('site-header')
  if (!host) return
  const list = NAV_ITEMS
    .map(
      (item) =>
        `<li><a href="/fjell/${item.href}" class="${item.key === activeKey ? 'active' : ''}" ${item.key === activeKey ? 'aria-current="page"' : ''}>${item.label}</a></li>`
    )
    .join('')

  host.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="/fjell/index.html" aria-label="Fjell — home">
        <span class="brand-mark">F</span>
        <span class="brand-name">Fjell<sup>Redning</sup></span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        <ul class="nav-list" id="navList">
          ${list}
          <li class="nav-cta"><a class="btn btn-orange" href="/fjell/missions.html">The log</a></li>
        </ul>
        <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="navList" aria-label="Toggle menu">
          <span class="bar"></span><span class="bar"></span><span class="bar"></span>
        </button>
      </nav>
    </div>
  `

  const btn = host.querySelector('#menuBtn')
  const listEl = host.querySelector('#navList')
  const body = document.body

  const close = () => {
    listEl.classList.remove('open')
    btn.classList.remove('open')
    btn.setAttribute('aria-expanded', 'false')
    body.style.overflow = ''
  }

  btn.addEventListener('click', () => {
    const open = listEl.classList.toggle('open')
    btn.classList.toggle('open', open)
    btn.setAttribute('aria-expanded', String(open))
    body.style.overflow = open ? 'hidden' : ''
  })

  listEl.querySelectorAll('a').forEach((a) => a.addEventListener('click', close))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && listEl.classList.contains('open')) close()
  })

  const onScroll = () => host.classList.toggle('scrolled', window.scrollY > 30)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
}

export function renderFooter() {
  const host = document.getElementById('site-footer')
  if (!host) return
  host.innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="/fjell/index.html" aria-label="Fjell — home">
            <span class="brand-mark">F</span>
            <span class="brand-name">Fjell<sup>Redning</sup></span>
          </a>
          <p class="footer-tag">Volunteer mountain rescue in the Jotunheimen region — 214 people on call, 365 nights a year, since 1957.</p>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4>The team</h4>
            <ul>
              <li><a href="/fjell/index.html">Home</a></li>
              <li><a href="/fjell/missions.html">The mission log</a></li>
              <li><a href="/fjell/volunteer.html">Volunteer</a></li>
              <li><a href="/fjell/contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Find us</h4>
            <ul>
              <li><a href="/fjell/contact.html">Høgfjellsvegen 8, Lom</a></li>
              <li><a href="mailto:post@fjellredning.no">post@fjellredning.no</a></li>
              <li><a href="tel:+4761211430">+47 61 21 14 30</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Emergency</h4>
            <ul>
              <li><span style="color:#5A6157">Call 113 (medical) or 112 (all)</span></li>
              <li><span style="color:#5A6157">The rescue is free. Always.</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Fjell redning. We go out so you can go up.</span>
        <span class="oncall">214 volunteers on call tonight</span>
      </div>
    </div>
  `
}

export function initReveal() {
  const els = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )
  els.forEach((el) => io.observe(el))
}

export function initForm() {
  const form = document.getElementById('contactForm')
  if (!form) return
  const status = form.querySelector('.form-status')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = form.querySelector('#name').value.trim()
    const email = form.querySelector('#email').value.trim()
    const message = form.querySelector('#message').value.trim()
    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field — the office reads everything.'
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'That email doesn\u2019t look quite right — check it once more.'
      return
    }
    status.textContent = `Takk, ${name}. Your message is with the support team — expect a reply within two working days.`
    form.reset()
  })
}

export function initCta() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'))
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    })
  })
}
