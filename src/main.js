import './style.css'

document.documentElement.lang = 'es'
document.title = 'Ivo Cosentino — Portfolio Full Stack'

const EMAIL_CONTACTO = 'ivo.cosentino@ejemplo.com'

const SERVICIOS_CANCHAS = {
  padel: {
    nombre: 'Pádel (Blindex / Indoor)',
    duracion: '90 min',
    base: 24000,
  },
  tenis: {
    nombre: 'Tenis (Polvo de ladrillo)',
    duracion: '60 min',
    base: 18000,
  },
}

const app = document.querySelector('#app')

app.innerHTML = `
  <header class="navbar" id="inicio">
    <div class="container navbar-inner">
      <a href="#inicio" class="brand" aria-label="Inicio — Ivo Cosentino">
        <span class="brand-mark">IC</span>
        <span class="brand-name">Ivo Cosentino<span class="brand-dot">.</span></span>
      </a>

      <nav aria-label="Navegación principal">
        <ul class="nav-links" id="nav-links">
          <li><a href="#proyectos"><span>01</span> Proyectos</a></li>
          <li><a href="#habilidades"><span>02</span> Habilidades</a></li>
          <li><a href="#contacto"><span>03</span> Contacto</a></li>
        </ul>
      </nav>

      <div class="nav-actions">
        <a href="#contacto" class="btn btn-primary nav-cta-desktop">Hablemos</a>
        <button
          type="button"
          class="nav-toggle"
          id="nav-toggle"
          aria-label="Abrir menú de navegación"
          aria-expanded="false"
          aria-controls="nav-links"
        >
          ☰
        </button>
      </div>
    </div>
  </header>

  <main>
    <!-- Hero Editorial con Avatar a la derecha -->
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-content">
          <div class="availability-pill">
            <span class="availability-dot" aria-hidden="true"></span>
            Disponible para proyectos y desafíos Full Stack
          </div>

          <p class="hero-eyebrow">Desarrollador Full Stack en formación · Fundación Pescar</p>

          <h1 class="hero-title">
            Hola, soy Ivo Cosentino.<br />
            Construyo software <span class="editorial-accent">claro y funcional.</span>
          </h1>

          <p class="hero-description">
            Diseño y desarrollo aplicaciones web con foco en <strong>lógica de negocio sólida</strong>,
            interfaces modernas y código mantenible. Combino pensamiento analítico con diseño editorial
            para transformar problemas reales en soluciones digitales.
          </p>

          <div class="hero-actions">
            <a href="#proyectos" class="btn btn-primary">Explorar proyectos ↓</a>
            <a href="#contacto" class="btn btn-secondary">Contactame</a>
          </div>

          <div class="hero-meta">
            <div class="meta-item">
              <span class="meta-label">Enfoque</span>
              <span class="meta-value">JavaScript & Web</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Proyecto activo</span>
              <span class="meta-value">Canchas Norte</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Ubicación</span>
              <span class="meta-value">Argentina · Remoto</span>
            </div>
          </div>
        </div>

        <aside class="hero-avatar-wrap" aria-label="Perfil de Ivo Cosentino">
          <div class="avatar-card">
            <div class="avatar-frame">
              <svg
                class="avatar-svg"
                viewBox="0 0 320 320"
                role="img"
                aria-label="Avatar ilustrado de Ivo Cosentino"
              >
                <defs>
                  <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#22C55E" />
                    <stop offset="50%" stop-color="#38BDF8" />
                    <stop offset="100%" stop-color="#FACC15" />
                  </linearGradient>
                  <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#1E293B" />
                    <stop offset="100%" stop-color="#0F172A" />
                  </linearGradient>
                </defs>

                <!-- Grilla editorial sutil -->
                <g stroke="rgba(148,163,184,0.12)" stroke-width="1">
                  <line x1="0" y1="80" x2="320" y2="80" />
                  <line x1="0" y1="160" x2="320" y2="160" />
                  <line x1="0" y1="240" x2="320" y2="240" />
                  <line x1="80" y1="0" x2="80" y2="320" />
                  <line x1="160" y1="0" x2="160" y2="320" />
                  <line x1="240" y1="0" x2="240" y2="320" />
                </g>

                <!-- Halo geométrico -->
                <circle cx="160" cy="148" r="96" fill="none" stroke="url(#ringGrad)" stroke-width="2" stroke-dasharray="6 6" opacity="0.65" />

                <!-- Silueta estilizada -->
                <path d="M68 310 C76 242 114 218 160 218 C206 218 244 242 252 310 Z" fill="url(#shirtGrad)" stroke="#38BDF8" stroke-opacity="0.35" stroke-width="2" />
                <circle cx="160" cy="140" r="54" fill="#1E293B" stroke="url(#ringGrad)" stroke-width="3" />

                <!-- Monograma editorial central -->
                <text
                  x="160"
                  y="153"
                  text-anchor="middle"
                  fill="#F8FAFC"
                  font-family="JetBrains Mono, monospace"
                  font-size="40"
                  font-weight="600"
                  letter-spacing="-2"
                >
                  IC
                </text>

                <!-- Acentos de color -->
                <circle cx="246" cy="74" r="10" fill="#22C55E" opacity="0.9" />
                <circle cx="74" cy="222" r="7" fill="#FACC15" opacity="0.9" />
                <rect x="228" y="226" width="22" height="6" rx="3" fill="#38BDF8" opacity="0.85" />
              </svg>
            </div>

            <div class="avatar-caption">
              <div>
                <p class="avatar-name">Ivo Cosentino</p>
                <p class="avatar-role">Full Stack Developer</p>
              </div>
              <span class="avatar-badge">2026</span>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <!-- 01 — Proyectos -->
    <section class="section" id="proyectos">
      <div class="container">
        <div class="section-header">
          <div class="section-heading">
            <span class="section-index section-index--green">01</span>
            <h2 class="section-title">Proyectos</h2>
          </div>
          <p class="section-subtitle">
            Trabajo práctico y desarrollo de lógica real aplicada a productos web.
          </p>
        </div>

        <div class="projects-grid">
          <!-- Proyecto destacado: proyecto-canchas-norte -->
          <article class="project-card project-card--featured">
            <div>
              <span class="project-kicker">Proyecto Integrador · Fundación Pescar</span>
              <h3 class="project-title">Canchas Norte — Pádel & Tenis</h3>
              <p class="project-repo">proyecto-canchas-norte / motor_turnos.js</p>
              <p class="project-desc">
                Sistema de gestión y cálculo de turnos deportivos para canchas de Pádel Indoor
                (90 min, base $24.000) y Tenis en polvo de ladrillo (60 min, base $18.000),
                construido con enfoque en reglas de negocio claras y trazabilidad.
              </p>

              <ul class="project-highlights">
                <li>Evalúa disponibilidad de cancha y estado de agenda con operadores lógicos <code>&&</code>.</li>
                <li>Aplica beneficios por perfil VIP o cupón promocional <code>PROMO20</code> mediante <code>||</code>.</li>
                <li>Calcula recargo automático por iluminación nocturna (&gt; 19:00 hs) e IVA del 21%.</li>
                <li>Emite trazabilidad detallada por consola para auditar cada reserva.</li>
              </ul>

              <div class="tag-list">
                <span class="tag tag--green">JavaScript ES6+</span>
                <span class="tag tag--yellow">Lógica de Negocio</span>
                <span class="tag tag--blue">motor_turnos.js</span>
                <span class="tag">Git</span>
              </div>
            </div>

            <!-- Simulador interactivo del motor de turnos -->
            <div class="sim-panel" aria-label="Simulador rápido de Canchas Norte">
              <div class="sim-header">
                <div class="sim-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <span class="sim-filename">simulador · motor_turnos.js</span>
              </div>

              <div class="sim-controls">
                <div class="sim-row" role="group" aria-label="Seleccionar servicio">
                  <button type="button" class="sim-chip is-active" data-servicio="padel">
                    Pádel · $24.000
                  </button>
                  <button type="button" class="sim-chip" data-servicio="tenis">
                    Tenis · $18.000
                  </button>
                </div>

                <div class="sim-toggles">
                  <label>
                    <input type="checkbox" id="sim-vip" />
                    VIP / PROMO20 (-20%)
                  </label>
                  <label>
                    <input type="checkbox" id="sim-noche" checked />
                    Nocturno &gt;19:00 (+15%)
                  </label>
                </div>
              </div>

              <pre class="sim-output" id="sim-output" aria-live="polite"></pre>
            </div>
          </article>

          <!-- Proyectos complementarios -->
          <div class="project-secondary-row">
            <article class="project-card">
              <span class="project-kicker" style="color: var(--blue);">Arquitectura Frontend</span>
              <h3 class="project-title">Portfolio Editorial Personal</h3>
              <p class="project-repo">mi_portfolio / Vite + Vanilla JS</p>
              <p class="project-desc">
                Sitio personal construido sin frameworks pesados, priorizando rendimiento,
                jerarquía tipográfica editorial, diseño responsivo y contraste accesible sobre tema oscuro.
              </p>
              <div class="tag-list">
                <span class="tag tag--blue">Vite</span>
                <span class="tag tag--green">HTML5 & CSS3</span>
                <span class="tag tag--yellow">Diseño Editorial</span>
              </div>
            </article>

            <article class="project-card">
              <span class="project-kicker" style="color: var(--yellow);">Próximamente</span>
              <h3 class="project-title">API & Persistencia Full Stack</h3>
              <p class="project-repo">roadmap / Backend & Bases de Datos</p>
              <p class="project-desc">
                Evolución del motor de turnos hacia una API REST con gestión de usuarios,
                reservas persistentes y panel de administración en tiempo real.
              </p>
              <div class="tag-list">
                <span class="tag tag--yellow">Node.js</span>
                <span class="tag tag--blue">REST API</span>
                <span class="tag tag--green">SQL / NoSQL</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- 02 — Habilidades -->
    <section class="section" id="habilidades">
      <div class="container">
        <div class="section-header">
          <div class="section-heading">
            <span class="section-index section-index--yellow">02</span>
            <h2 class="section-title">Habilidades</h2>
          </div>
          <p class="section-subtitle">
            Base técnica en crecimiento constante, combinando fundamentos de ingeniería y práctica diaria.
          </p>
        </div>

        <div class="skills-grid">
          <article class="skill-card skill-card--blue">
            <span class="skill-label">Interfaz & Web</span>
            <h3>Frontend & Diseño UI</h3>
            <p>
              Maquetación semántica, layouts responsivos con CSS Grid/Flexbox e interactividad con JavaScript moderno.
            </p>
            <ul class="skill-items">
              <li class="tag tag--blue">HTML5</li>
              <li class="tag tag--blue">CSS3</li>
              <li class="tag tag--blue">JavaScript ES6+</li>
              <li class="tag">Vite</li>
              <li class="tag">Responsive Design</li>
            </ul>
          </article>

          <article class="skill-card skill-card--green">
            <span class="skill-label">Lógica & Sistemas</span>
            <h3>Programación & Backend</h3>
            <p>
              Modelado de reglas de negocio, control de flujo, validación de estados y estructuración modular del código.
            </p>
            <ul class="skill-items">
              <li class="tag tag--green">Algoritmos</li>
              <li class="tag tag--green">Lógica de Negocio</li>
              <li class="tag tag--green">Node.js</li>
              <li class="tag">Trazabilidad</li>
              <li class="tag">Modularización</li>
            </ul>
          </article>

          <article class="skill-card skill-card--yellow">
            <span class="skill-label">Flujo & Ingeniería</span>
            <h3>Herramientas & Prácticas</h3>
            <p>
              Control de versiones profesional, documentación técnica clara y trabajo organizado en entornos locales.
            </p>
            <ul class="skill-items">
              <li class="tag tag--yellow">Git & GitHub</li>
              <li class="tag tag--yellow">VS Code</li>
              <li class="tag tag--yellow">PowerShell / CLI</li>
              <li class="tag">npm</li>
              <li class="tag">Documentación</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- 03 — Contacto -->
    <section class="section" id="contacto">
      <div class="container">
        <div class="section-header">
          <div class="section-heading">
            <span class="section-index section-index--blue">03</span>
            <h2 class="section-title">Contacto</h2>
          </div>
          <p class="section-subtitle">
            ¿Tenés una idea, proyecto o búsqueda laboral? Escribime y coordinamos.
          </p>
        </div>

        <div class="contact-grid">
          <div class="contact-copy">
            <h3>Construyamos algo juntos.</h3>
            <p>
              Estoy abierto a oportunidades junior / trainee, proyectos colaborativos y espacios
              donde pueda aportar valor mientras sigo creciendo como desarrollador Full Stack.
            </p>

            <div class="contact-channels">
              <div class="channel-item">
                <div>
                  <span class="channel-label">Email</span>
                  <span class="channel-value">${EMAIL_CONTACTO}</span>
                </div>
                <button type="button" class="btn btn-ghost" id="copy-email">Copiar</button>
              </div>

              <a class="channel-item" href="https://github.com/" target="_blank" rel="noreferrer">
                <div>
                  <span class="channel-label">GitHub</span>
                  <span class="channel-value">github.com/ivocosentino</span>
                </div>
                <span style="color: var(--blue);">↗</span>
              </a>

              <a class="channel-item" href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                <div>
                  <span class="channel-label">LinkedIn</span>
                  <span class="channel-value">linkedin.com/in/ivocosentino</span>
                </div>
                <span style="color: var(--green);">↗</span>
              </a>
            </div>
          </div>

          <form class="contact-form" id="contact-form" novalidate>
            <div class="field">
              <label for="nombre">Nombre</label>
              <input id="nombre" name="nombre" type="text" placeholder="Tu nombre" required />
            </div>

            <div class="field">
              <label for="email">Correo electrónico</label>
              <input id="email" name="email" type="email" placeholder="tu@correo.com" required />
            </div>

            <div class="field">
              <label for="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                name="mensaje"
                placeholder="Contame sobre tu proyecto o propuesta..."
                required
              ></textarea>
            </div>

            <button type="submit" class="btn btn-primary">Enviar mensaje</button>
            <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer-inner">
      <span>© ${new Date().getFullYear()} Ivo Cosentino · Hecho con Vite & JavaScript.</span>
      <a href="#inicio" class="footer-top">Volver arriba ↑</a>
    </div>
  </footer>
`

/* =========================
   Interactividad: Menú móvil
   ========================= */
const navToggle = document.querySelector('#nav-toggle')
const navLinks = document.querySelector('#nav-links')

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open')
  navToggle.setAttribute('aria-expanded', String(isOpen))
  navToggle.textContent = isOpen ? '✕' : '☰'
})

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open')
    navToggle.setAttribute('aria-expanded', 'false')
    navToggle.textContent = '☰'
  })
})

/* =========================
   Interactividad: Simulador Canchas Norte
   ========================= */
let servicioActual = 'padel'
const simButtons = document.querySelectorAll('.sim-chip')
const simVip = document.querySelector('#sim-vip')
const simNoche = document.querySelector('#sim-noche')
const simOutput = document.querySelector('#sim-output')

const formatoARS = (monto) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(monto)

function actualizarSimulador() {
  const servicio = SERVICIOS_CANCHAS[servicioActual]
  const aplicaBeneficio = simVip.checked
  const esNocturno = simNoche.checked

  const descuento = aplicaBeneficio ? servicio.base * 0.2 : 0
  const recargoLuz = esNocturno ? servicio.base * 0.15 : 0
  const subtotal = servicio.base - descuento + recargoLuz
  const iva = subtotal * 0.21
  const total = subtotal + iva

  simOutput.innerHTML = `<span class="out-key">servicio:</span> ${servicio.nombre} (${servicio.duracion})
<span class="out-key">agenda_ok:</span> <span class="out-green">true</span> (disponible && abierta)
<span class="out-key">base:</span> ${formatoARS(servicio.base)}
<span class="out-key">beneficio (VIP || PROMO20):</span> <span class="out-yellow">-${formatoARS(descuento)}</span>
<span class="out-key">iluminación (&gt;19:00):</span> +${formatoARS(recargoLuz)}
<span class="out-key">iva (21%):</span> +${formatoARS(iva)}
<span class="out-key">total_final:</span> <span class="out-green">${formatoARS(total)}</span>`
}

simButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    servicioActual = btn.dataset.servicio
    simButtons.forEach((b) => b.classList.toggle('is-active', b === btn))
    actualizarSimulador()
  })
})

simVip.addEventListener('change', actualizarSimulador)
simNoche.addEventListener('change', actualizarSimulador)
actualizarSimulador()

/* =========================
   Interactividad: Copiar email y formulario
   ========================= */
const copyBtn = document.querySelector('#copy-email')
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(EMAIL_CONTACTO)
    copyBtn.textContent = '¡Copiado!'
    setTimeout(() => {
      copyBtn.textContent = 'Copiar'
    }, 2000)
  } catch {
    copyBtn.textContent = EMAIL_CONTACTO
  }
})

const contactForm = document.querySelector('#contact-form')
const formStatus = document.querySelector('#form-status')

contactForm.addEventListener('submit', (event) => {
  event.preventDefault()
  const nombre = contactForm.nombre.value.trim()
  const email = contactForm.email.value.trim()
  const mensaje = contactForm.mensaje.value.trim()

  if (!nombre || !email || !mensaje) {
    formStatus.style.color = '#FACC15'
    formStatus.textContent = 'Completá nombre, correo y mensaje antes de enviar.'
    return
  }

  formStatus.style.color = '#22C55E'
  formStatus.textContent = `¡Gracias, ${nombre}! Tu mensaje quedó listo para enviarse a Ivo Cosentino.`
  contactForm.reset()
})
