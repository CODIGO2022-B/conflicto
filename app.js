// app.js - Lógica Central de la SPA NegociaMaster

document.addEventListener("DOMContentLoaded", () => {
  
  // ==========================================
  // ESTADO Y RENDIMIENTO DEL ESTUDIANTE (XP, Nivel, etc.)
  // ==========================================
  let studentStats = {
    xp: 0,
    level: 1,
    streak: 1,
    lastStudyDate: "",
    completedCases: [],
    masteredCards: [],
    totalPomodoros: 0,
    quizHighscore: 0
  };

  // Cargar estadísticas guardadas del usuario
  function loadStats() {
    const saved = localStorage.getItem("negocia_master_stats");
    if (saved) {
      studentStats = JSON.parse(saved);
      // Validar racha diaria
      checkStreak();
    } else {
      studentStats.lastStudyDate = getTodayDateString();
      saveStats();
    }
    updateProfileUI();
  }

  function saveStats() {
    localStorage.setItem("negocia_master_stats", JSON.stringify(studentStats));
  }

  function addXP(amount) {
    studentStats.xp += amount;
    // Lógica de subida de nivel (100 XP por nivel)
    const needed = studentStats.level * 100;
    if (studentStats.xp >= needed) {
      studentStats.xp -= needed;
      studentStats.level += 1;
      playSynthesizedSound("levelUp");
      showNotification(`🎉 ¡Felicidades! Subiste al Nivel ${studentStats.level}`);
    } else {
      playSynthesizedSound("xp");
    }
    saveStats();
    updateProfileUI();
  }

  function checkStreak() {
    const today = getTodayDateString();
    if (studentStats.lastStudyDate === today) return;

    const yesterday = getYesterdayDateString();
    if (studentStats.lastStudyDate === yesterday) {
      studentStats.streak += 1;
    } else if (studentStats.lastStudyDate !== "") {
      studentStats.streak = 1; // Racha rota
    }
    studentStats.lastStudyDate = today;
    saveStats();
  }

  function updateProfileUI() {
    document.getElementById("profile-level").textContent = studentStats.level;
    document.getElementById("total-xp-counter").textContent = studentStats.xp + (studentStats.level - 1) * 100;
    
    const needed = studentStats.level * 100;
    document.getElementById("profile-xp-text").textContent = `${studentStats.xp} / ${needed} XP`;
    
    const fillPercent = (studentStats.xp / needed) * 100;
    document.getElementById("profile-xp-fill").style.width = `${fillPercent}%`;
    
    // Racha
    document.getElementById("streak-days").textContent = studentStats.streak;

    // Rango del perfil
    let rank = "Novato de la Negociación";
    const totalXP = studentStats.xp + (studentStats.level - 1) * 100;
    if (totalXP >= 800) rank = "Negociador de Élite (MAPAN Master)";
    else if (totalXP >= 500) rank = "Mediador Experto";
    else if (totalXP >= 250) rank = "Estratega Ganar-Ganar";
    else if (totalXP >= 100) rank = "Negociador Junior";
    
    document.getElementById("profile-rank").textContent = rank;
  }

  // ==========================================
  // EFECTOS DE SONIDO SINTETIZADOS (Web Audio API)
  // ==========================================
  let audioCtx = null;

  function initAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  function playSynthesizedSound(type) {
    try {
      initAudio();
      if (!audioCtx) return;
      
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      const now = audioCtx.currentTime;
      
      if (type === "xp") {
        // Sonido corto agudo (acierto o ganancia de xp)
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.15); // G5
        gainNode.gain.setValueAtTime(0.15, now);
        gainNode.gain.linearRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === "success") {
        // Acorde triunfal arpegiado
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
        osc.frequency.setValueAtTime(1046.50, now + 0.24); // C6
        gainNode.gain.setValueAtTime(0.2, now);
        gainNode.gain.linearRampToValueAtTime(0.001, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.5);
      } else if (type === "error") {
        // Tono descendente y áspero
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220.00, now); // A3
        osc.frequency.linearRampToValueAtTime(130.81, now + 0.25); // C3
        gainNode.gain.setValueAtTime(0.15, now);
        gainNode.gain.linearRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === "levelUp") {
        // Fanfarria alegre
        osc.type = "sine";
        const freqs = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
        freqs.forEach((f, i) => {
          osc.frequency.setValueAtTime(f, now + i * 0.06);
        });
        gainNode.gain.setValueAtTime(0.25, now);
        gainNode.gain.linearRampToValueAtTime(0.001, now + 0.6);
        osc.start(now);
        osc.stop(now + 0.6);
      } else if (type === "pomoClick") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(880.00, now);
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.linearRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === "alarm") {
        // Campanas alternadas
        osc.type = "sine";
        osc.frequency.setValueAtTime(659.25, now); // E5
        osc.frequency.setValueAtTime(523.25, now + 0.15); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.3); // E5
        gainNode.gain.setValueAtTime(0.2, now);
        gainNode.gain.linearRampToValueAtTime(0.001, now + 0.6);
        osc.start(now);
        osc.stop(now + 0.6);
      }
    } catch (e) {
      console.log("Audio not supported or blocked by browser gesture", e);
    }
  }

  // Notificación flotante en pantalla
  function showNotification(text) {
    const toast = document.createElement("div");
    toast.className = "toast-notification";
    toast.innerHTML = `<i class="fa-solid fa-trophy text-yellow"></i> <span>${text}</span>`;
    document.body.appendChild(toast);
    
    // Animación de entrada y salida
    setTimeout(() => {
      toast.classList.add("show");
    }, 100);

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  // ==========================================
  // SPA ROUTER (ENRUTADOR DINÁMICO) e INTERACTIVIDAD DE MENÚ MÓVIL
  // ==========================================
  const links = document.querySelectorAll(".nav-link");
  const currentTitle = document.getElementById("current-page-title");
  const dynamicContent = document.getElementById("dynamic-content");
  
  const menuToggle = document.getElementById("menu-toggle");
  const menuClose = document.getElementById("menu-close");
  const sidebarOverlay = document.getElementById("sidebar-overlay");
  const sidebar = document.getElementById("app-sidebar");

  function openMobileMenu() {
    if (sidebar) sidebar.classList.add("open");
    if (sidebarOverlay) sidebarOverlay.classList.add("active");
  }

  function closeMobileMenu() {
    if (sidebar) sidebar.classList.remove("open");
    if (sidebarOverlay) sidebarOverlay.classList.remove("active");
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", openMobileMenu);
  }
  if (menuClose) {
    menuClose.addEventListener("click", closeMobileMenu);
  }
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener("click", closeMobileMenu);
  }

  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      // Inicializar el contexto de audio si es la primera interacción
      initAudio();
      
      const target = link.getAttribute("data-target");
      
      // Actualizar enlaces activos
      links.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      
      // Actualizar título
      const titleText = link.querySelector("span").textContent;
      currentTitle.textContent = titleText;
      
      // Cargar vista correspondiente
      renderView(target);
      
      // Cerrar menú móvil si está abierto
      closeMobileMenu();
    });
  });

  function renderView(viewName) {
    dynamicContent.innerHTML = `<div class="loading-spinner"><i class="fa-solid fa-circle-notch fa-spin"></i> Cargando...</div>`;
    
    // Pequeño retardo para simular transiciones fluidas de renderizado
    setTimeout(() => {
      switch (viewName) {
        case "dashboard":
          renderDashboard();
          break;
        case "naturaleza":
          renderNaturaleza();
          break;
        case "planificacion":
          renderPlanificacion();
          break;
        case "estrategias":
          renderEstrategias();
          break;
        case "flashcards":
          renderFlashcards();
          break;
        case "quiz":
          renderQuiz();
          break;
        case "simulador":
          renderSimulador();
          break;
        case "pomodoro":
          renderPomodoro();
          break;
        default:
          renderDashboard();
      }
    }, 150);
  }

  // ==========================================
  // VISTA: DASHBOARD DE INICIO
  // ==========================================
  function renderDashboard() {
    const totalXP = studentStats.xp + (studentStats.level - 1) * 100;
    const casesCount = studentStats.completedCases.length;
    const flashCount = studentStats.masteredCards.length;
    
    dynamicContent.innerHTML = `
      <div class="card card-welcome animate-fade">
        <h2>👋 ¡Bienvenido de nuevo, Negociador!</h2>
        <p>Tu camino para dominar la teoría y práctica de la negociación empresarial y colaborativa. Estudia el material visual de los módulos a la izquierda, ejercita tu memoria con las Flashcards y ponte a prueba en el Simulador de Casos Prácticos.</p>
      </div>

      <div class="dashboard-summary-grid">
        <div class="card dashboard-stat-card">
          <div class="stat-icon-wrapper"><i class="fa-solid fa-gem"></i></div>
          <div class="stat-details">
            <h3>${totalXP}</h3>
            <p>XP Acumulados</p>
          </div>
        </div>
        <div class="card dashboard-stat-card">
          <div class="stat-icon-wrapper"><i class="fa-solid fa-graduation-cap"></i></div>
          <div class="stat-details">
            <h3>${studentStats.level}</h3>
            <p>Nivel de Estudiante</p>
          </div>
        </div>
        <div class="card dashboard-stat-card">
          <div class="stat-icon-wrapper"><i class="fa-solid fa-gamepad"></i></div>
          <div class="stat-details">
            <h3>${casesCount} / 4</h3>
            <p>Casos Completados</p>
          </div>
        </div>
        <div class="card dashboard-stat-card">
          <div class="stat-icon-wrapper"><i class="fa-solid fa-clone"></i></div>
          <div class="stat-details">
            <h3>${flashCount} / ${STUDY_DATA.flashcards.length}</h3>
            <p>Tarjetas Memorizadas</p>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>🚀 Ruta de Aprendizaje Sugerida</h3>
        <div class="etapas-timeline" style="margin-top: 1.5rem;">
          <div class="etapa-item active">
            <div class="etapa-marker"></div>
            <div class="etapa-content">
              <h4>Módulo 1: Naturaleza del Conflicto y Modelo Thomas-Kilmann</h4>
              <p>Domina los 5 estilos principales para reaccionar ante conflictos y las 6 etapas de la negociación (PDF 5).</p>
            </div>
          </div>
          <div class="etapa-item">
            <div class="etapa-marker"></div>
            <div class="etapa-content">
              <h4>Módulo 2: Planificación, Métricas y Tácticas de Poder</h4>
              <p>Aprende a formular metas, calcular tu MAPAN (BATNA) y neutralizar las 10 tácticas clásicas (PDF 6).</p>
            </div>
          </div>
          <div class="etapa-item">
            <div class="etapa-marker"></div>
            <div class="etapa-content">
              <h4>Módulo 3: Estrategias Ganar-Ganar (Colaboración pura)</h4>
              <p>Descubre la diferencia entre Posiciones e Intereses, las herramientas de negociación y las 8 estrategias prácticas (PDF 7).</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================
  // VISTA: MÓDULO 1: NATURALEZA
  // ==========================================
  function renderNaturaleza() {
    const data = STUDY_DATA.modules.naturaleza;
    
    // Construir lista de cualidades
    let qualHtml = "";
    data.cualidades.forEach(q => {
      qualHtml += `<span class="quality-tag">${q}</span>`;
    });

    // Construir tabla de Thomas-Kilmann
    let tkHtml = "";
    data.thomasKilmann.forEach((style, index) => {
      const activeClass = index === 4 ? "active" : ""; // Colaborar activo por defecto
      const styleClass = `style-${style.estilo.toLowerCase()}`;
      tkHtml += `
        <button class="tk-style-btn ${styleClass} ${activeClass}" data-index="${index}">
          <h4>${style.estilo}</h4>
          <p>${style.assert}</p>
        </button>
      `;
    });

    // Construir etapas timeline
    let etapasHtml = "";
    data.etapas.forEach(etapa => {
      let bullets = "";
      etapa.claves.forEach(c => {
        bullets += `<li>${c}</li>`;
      });
      etapasHtml += `
        <div class="etapa-item" data-paso="${etapa.paso}">
          <div class="etapa-marker"></div>
          <div class="etapa-content">
            <h4>${etapa.paso}. ${etapa.nombre}</h4>
            <p><strong>Objetivo:</strong> ${etapa.obj}</p>
            <ul class="etapa-details-list">
              ${bullets}
            </ul>
          </div>
        </div>
      `;
    });

    dynamicContent.innerHTML = `
      <div class="card">
        <h2>${data.title}</h2>
        <p style="margin-top: 0.5rem; color: var(--text-muted);">${data.concept}</p>
      </div>

      <div class="card">
        <h3>📊 Cuadrícula del Modelo Thomas-Kilmann</h3>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;">
          Haz click en cualquier estilo dentro de la cuadrícula interactiva para visualizar sus ventajas, desventajas y un caso real peruano de estudio.
        </p>
        
        <div class="thomas-kilmann-container">
          <div class="tk-grid-wrapper">
            <div class="tk-axis-y-label">Asertividad (Metas Propias) &rarr;</div>
            <div class="tk-axis-x-label">Cooperación (Relación con el otro) &rarr;</div>
            <div class="tk-grid-quadrants">
              ${tkHtml}
            </div>
          </div>
          
          <div class="tk-details-panel" id="tk-details-panel">
            <!-- Se carga dinámicamente al hacer click en la grilla -->
          </div>
        </div>
      </div>

      <div class="card">
        <h3>⏳ Las 6 Etapas del Proceso de Negociación</h3>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem;">
          Haz click en cualquier etapa para desplegar los puntos clave y objetivos necesarios en cada fase según las diapositivas.
        </p>
        <div class="etapas-timeline" id="etapas-click-timeline">
          ${etapasHtml}
        </div>
      </div>

      <div class="card">
        <h3>🌟 Cualidades de un Buen Negociador</h3>
        <div class="qualities-cloud">
          ${qualHtml}
        </div>
      </div>
    `;

    // Interacciones de la Grilla Thomas-Kilmann
    const tkButtons = document.querySelectorAll(".tk-style-btn");
    const tkDetailsPanel = document.getElementById("tk-details-panel");

    function displayTKDetails(index) {
      const style = data.thomasKilmann[index];
      tkButtons.forEach(btn => btn.classList.remove("active"));
      
      const activeBtn = document.querySelector(`.style-${style.estilo.toLowerCase()}`);
      if (activeBtn) activeBtn.classList.add("active");
      
      tkDetailsPanel.innerHTML = `
        <div class="tk-details-card" style="border-left-color: ${style.color}">
          <div class="tk-details-header">
            <h3>Estilo: ${style.estilo}</h3>
            <span class="tk-details-badge" style="color: ${style.color}">${style.assert}</span>
          </div>
          <p><strong>Lema de Acción:</strong> <em>"${style.lema}"</em></p>
          <p><strong>Características:</strong> ${style.caract}</p>
          
          <h5>✔️ Ventajas:</h5>
          <p>${style.ventajas}</p>
          
          <h5>❌ Desventajas:</h5>
          <p>${style.desventajas}</p>
          
          <h5 style="color: var(--accent-secondary)">🇵🇪 Ejemplo de Caso Real:</h5>
          <p style="font-style: italic; background: rgba(0,0,0,0.15); padding: 0.75rem; border-radius: 6px; border: 1px solid var(--border-color);">
            ${style.ejemplo}
          </p>
        </div>
      `;
    }

    tkButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const index = parseInt(btn.getAttribute("data-index"));
        displayTKDetails(index);
        playSynthesizedSound("pomoClick");
      });
    });

    // Mostrar el primer estilo por defecto (Colaborar)
    displayTKDetails(4);

    // Interacciones del Timeline de Etapas
    const etapaItems = document.querySelectorAll("#etapas-click-timeline .etapa-item");
    etapaItems.forEach(item => {
      item.addEventListener("click", () => {
        const isActive = item.classList.contains("active");
        etapaItems.forEach(i => i.classList.remove("active"));
        if (!isActive) {
          item.classList.add("active");
          playSynthesizedSound("pomoClick");
        }
      });
    });
    // Activar el paso 1 por defecto
    etapaItems[0].classList.add("active");
  }

  // ==========================================
  // VISTA: MÓDULO 2: PLANIFICACIÓN
  // ==========================================
  function renderPlanificacion() {
    const data = STUDY_DATA.modules.planificacion;

    // Procesar tácticas
    let tacticsHtml = "";
    data.tacticas.forEach((t, i) => {
      tacticsHtml += `
        <div class="tactic-card" data-index="${i}">
          <h4>
            <span>${t.nombre}</span>
            <i class="fa-solid fa-chevron-down"></i>
          </h4>
          <p class="tactic-desc">${t.definicion}</p>
          <div class="tactic-counter">
            <strong>🛡️ Cómo neutralizarla (Contra-táctica):</strong> ${t.counter}
          </div>
        </div>
      `;
    });

    dynamicContent.innerHTML = `
      <div class="card">
        <h2>${data.title}</h2>
        <p style="color: var(--text-muted); margin-top: 0.5rem;">Antes de sentarse a la mesa de negociación, planificar es el 80% del éxito. Debes estructurar tus metas, evaluar a la contraparte e identificar tu MAPAN.</p>
      </div>

      <!-- COMPARACIÓN DESLIZABLE INTERACTIVA -->
      <div class="card">
        <h3>⚖️ Estrategias de Acuerdo: Distributivo vs. Integrador</h3>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;">
          Desliza o haz click en los botones para alternar la iluminación de los enfoques y analizar las diferencias clave.
        </p>

        <div class="slider-comparison-container">
          <div class="comparison-slider-wrapper" id="comp-slider-box">
            <div class="comparison-slider-indicator"></div>
            <div class="comparison-label-btn active" id="btn-dist">Negociación Distributiva</div>
            <div class="comparison-label-btn" id="btn-int">Negociación Integradora (Colaborativa)</div>
          </div>

          <table class="comparison-table">
            <thead>
              <tr>
                <th>Característica del Acuerdo</th>
                <th>Enfoque Distributivo</th>
                <th>Enfoque Integrador</th>
              </tr>
            </thead>
            <tbody>
              <tr class="comparison-row">
                <td><strong>Meta Principal</strong></td>
                <td class="comparison-val highlighted val-dist">${data.distributivoVsIntegrador.meta.dist}</td>
                <td class="comparison-val val-int">${data.distributivoVsIntegrador.meta.int}</td>
              </tr>
              <tr class="comparison-row">
                <td><strong>Motivación</strong></td>
                <td class="comparison-val highlighted val-dist" style="color: #ef4444; font-weight: bold;">${data.distributivoVsIntegrador.motivacion.dist}</td>
                <td class="comparison-val val-int" style="color: #10b981; font-weight: bold;">${data.distributivoVsIntegrador.motivacion.int}</td>
              </tr>
              <tr class="comparison-row">
                <td><strong>Enfoque Central</strong></td>
                <td class="comparison-val highlighted val-dist">${data.distributivoVsIntegrador.enfoque.dist}</td>
                <td class="comparison-val val-int">${data.distributivoVsIntegrador.enfoque.int}</td>
              </tr>
              <tr class="comparison-row">
                <td><strong>Intereses Mutuos</strong></td>
                <td class="comparison-val highlighted val-dist">${data.distributivoVsIntegrador.intereses.dist}</td>
                <td class="comparison-val val-int">${data.distributivoVsIntegrador.intereses.int}</td>
              </tr>
              <tr class="comparison-row">
                <td><strong>Información Compartida</strong></td>
                <td class="comparison-val highlighted val-dist">${data.distributivoVsIntegrador.informacion.dist}</td>
                <td class="comparison-val val-int">${data.distributivoVsIntegrador.informacion.int}</td>
              </tr>
              <tr class="comparison-row">
                <td><strong>Duración de la Relación</strong></td>
                <td class="comparison-val highlighted val-dist">${data.distributivoVsIntegrador.relacion.dist}</td>
                <td class="comparison-val val-int">${data.distributivoVsIntegrador.relacion.int}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- CALCULADORA INTERACTIVA DE MAPAN -->
      <div class="card">
        <h3>🧮 Calculadora Interactiva de MAPAN Strength</h3>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;">
          Define un caso hipotético o real y evalúa qué tan fuerte es tu posición fuera de la mesa de negociación.
        </p>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <div class="metric-bar-group">
              <label style="font-size: 0.85rem; font-weight: 500;">1. ¿Qué tan buena es tu mejor oferta alternativa (Plan B)?</label>
              <select id="mapan-q1" class="theme-dropdown">
                <option value="1">Muy mala (no tengo plan B realista)</option>
                <option value="3">Regular (puedo sobrevivir pero con pérdidas)</option>
                <option value="5">Excelente (tengo un plan B casi tan bueno como el ideal)</option>
              </select>
            </div>
            
            <div class="metric-bar-group">
              <label style="font-size: 0.85rem; font-weight: 500;">2. ¿Qué costo te genera romper esta negociación?</label>
              <select id="mapan-q2" class="theme-dropdown">
                <option value="1">Extremo (si no negocio hoy, quiebro / repruebo)</option>
                <option value="3">Moderado (me costará tiempo y algunos recursos)</option>
                <option value="5">Casi nulo (puedo retirarme sin problemas)</option>
              </select>
            </div>

            <div class="metric-bar-group">
              <label style="font-size: 0.85rem; font-weight: 500;">3. ¿Qué tan aferrada está la contraparte a su postura?</label>
              <select id="mapan-q3" class="theme-dropdown">
                <option value="5">Flexibles (están ansiosos por cooperar con nosotros)</option>
                <option value="3">Moderados (quieren cooperar pero defienden sus márgenes)</option>
                <option value="1">Intransigentes (estilo Competitivo cerrado)</option>
              </select>
            </div>

            <button class="btn-primary" id="calc-mapan-btn" style="margin-top: 0.5rem; width: 100%;">
              Calcular Fuerza de mi MAPAN
            </button>
          </div>

          <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; background: rgba(0,0,0,0.15); border-radius: 12px; border: 1px solid var(--border-color); padding: 1.5rem; text-align: center;">
            <h4 style="color: var(--accent-secondary)">Tu Poder de Negociación:</h4>
            <div style="font-size: 3rem; font-weight: 800; font-family: Outfit; margin: 0.5rem 0; color: var(--accent-color)" id="mapan-score-text">--</div>
            <p id="mapan-feedback-text" style="font-size: 0.85rem; color: var(--text-muted);">
              Completa las preguntas de arriba para obtener el análisis estratégico de tu alternativa.
            </p>
          </div>
        </div>
      </div>

      <!-- TÁCTICAS Y CONTRA-TÁCTICAS -->
      <div class="card">
        <h3>🛡️ Las 10 Tácticas de Negociación y cómo Neutralizarlas</h3>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;">
          Haz click en cualquier táctica para desplegar su definición detallada y la <strong>estrategia de defensa</strong> recomendada para neutralizar su poder.
        </p>
        <div class="tactics-grid">
          ${tacticsHtml}
        </div>
      </div>
    `;

    // Lógica del Slider de Comparación
    const btnDist = document.getElementById("btn-dist");
    const btnInt = document.getElementById("btn-int");
    const sliderBox = document.getElementById("comp-slider-box");
    const valDistElements = document.querySelectorAll(".val-dist");
    const valIntElements = document.querySelectorAll(".val-int");

    function setComparison(type) {
      if (type === "dist") {
        btnDist.classList.add("active");
        btnInt.classList.remove("active");
        sliderBox.classList.remove("integrative-active");
        valDistElements.forEach(el => el.classList.add("highlighted"));
        valIntElements.forEach(el => el.classList.remove("highlighted"));
      } else {
        btnDist.classList.remove("active");
        btnInt.classList.add("active");
        sliderBox.classList.add("integrative-active");
        valDistElements.forEach(el => el.classList.remove("highlighted"));
        valIntElements.forEach(el => el.classList.add("highlighted"));
      }
      playSynthesizedSound("pomoClick");
    }

    btnDist.addEventListener("click", () => setComparison("dist"));
    btnInt.addEventListener("click", () => setComparison("int"));

    // Lógica de la calculadora de MAPAN
    const calcBtn = document.getElementById("calc-mapan-btn");
    calcBtn.addEventListener("click", () => {
      const q1 = parseInt(document.getElementById("mapan-q1").value);
      const q2 = parseInt(document.getElementById("mapan-q2").value);
      const q3 = parseInt(document.getElementById("mapan-q3").value);
      
      const score = ((q1 + q2 + q3) / 15) * 100;
      const scoreText = document.getElementById("mapan-score-text");
      const feedbackText = document.getElementById("mapan-feedback-text");
      
      scoreText.textContent = `${Math.round(score)}%`;
      
      if (score >= 80) {
        scoreText.style.color = "#10b981"; // verde
        feedbackText.textContent = "🔥 MAPAN Extremadamente Fuerte. Tienes alternativas sólidas y un costo de salida nulo. Puedes presionar con firmeza por un trato colaborativo óptimo; si no acceden, puedes retirarte con confianza total.";
      } else if (score >= 50) {
        scoreText.style.color = "#f97316"; // naranja
        feedbackText.textContent = "⚡ MAPAN Moderado. Tienes opciones de repuesto aceptables, pero no son perfectas. Te conviene buscar un acuerdo integrador Ganar-Ganar, negociando concesiones de forma equilibrada.";
      } else {
        scoreText.style.color = "#ef4444"; // rojo
        feedbackText.textContent = "⚠️ MAPAN Débil. Careces de alternativas realistas y romper la negociación sería catastrófico para ti. Evita confrontaciones competitivas directas. Tu mejor estrategia es generar confianza mutua y apelar al valor a largo plazo.";
      }
      playSynthesizedSound("success");
    });

    // Lógica de Tácticas Acordeón
    const tacticCards = document.querySelectorAll(".tactic-card");
    tacticCards.forEach(card => {
      card.addEventListener("click", () => {
        const isActive = card.classList.contains("active");
        tacticCards.forEach(c => c.classList.remove("active"));
        if (!isActive) {
          card.classList.add("active");
          playSynthesizedSound("pomoClick");
        }
      });
    });
  }

  // ==========================================
  // VISTA: MÓDULO 3: ESTRATEGIAS GANAR-GANAR
  // ==========================================
  function renderEstrategias() {
    const data = STUDY_DATA.modules.estrategias;

    // Procesar herramientas
    let toolsHtml = "";
    data.herramientas.forEach(h => {
      toolsHtml += `
        <div class="card pi-concept-card" style="margin-bottom: 0;">
          <h4 style="color: var(--accent-color); font-size: 1.1rem;"><i class="fa-solid fa-wrench"></i> ${h.tipo}</h4>
          <p>${h.desc}</p>
          <div class="example"><strong>Caso Aplicado:</strong> ${h.example}</div>
        </div>
      `;
    });

    // Procesar estrategias ganar-ganar
    let winWinHtml = "";
    data.ganarGanarTacticas.forEach(w => {
      winWinHtml += `
        <li style="margin-bottom: 0.85rem; font-size: 0.95rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem; display: flex; align-items: flex-start; gap: 0.85rem;">
          <span style="background: var(--accent-color); color: #fff; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700; flex-shrink: 0; margin-top: 2px;">${w.num}</span>
          <div>
            <strong>${w.tactica}:</strong>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.1rem;">${w.desc}</p>
          </div>
        </li>
      `;
    });

    dynamicContent.innerHTML = `
      <div class="card">
        <h2>${data.title}</h2>
        <p style="color: var(--text-muted); margin-top: 0.5rem;">Las estrategias de mutuo beneficio no son simple idealismo; son la forma más rentable y sostenible de resolver conflictos complejos agregando valor al acuerdo.</p>
      </div>

      <!-- POSICIONES VS INTERESES INTERACTIVO -->
      <div class="card">
        <h3>🔍 Separador de Conceptos: Posiciones vs. Intereses</h3>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;">
          Alterna los botones para visualizar cómo cambia una demanda rígida (Posición) a un requerimiento real flexible (Interés) en un caso cotidiano de estudio.
        </p>

        <div class="positions-interests-tool">
          <div class="pi-toggle-container">
            <button class="pi-btn active" id="btn-pi-pos">Ver Posición (El "Qué")</button>
            <button class="pi-btn" id="btn-pi-int">Ver Interés (El "Por qué")</button>
          </div>

          <div class="pi-display-cards">
            <!-- Tarjeta 1: Estudiante 1 -->
            <div class="pi-concept-card position-accent" id="pi-card-1">
              <span style="font-size: 0.7rem; text-transform: uppercase; font-weight: bold; color: #ef4444;" id="pi-badge-1">Posición de Estudiante A</span>
              <h4 id="pi-title-1">"Quiero el salón toda la mañana del viernes"</h4>
              <p id="pi-desc-1">La demanda inicial es cerrada y no ofrece opciones de salida. Si el Estudiante B la rechaza, se genera un estancamiento inmediato.</p>
              <div class="example" id="pi-ex-1"><strong>Características:</strong> Rígida, Punto de partida inicial, Dificulta el mutuo acuerdo.</div>
            </div>

            <!-- Tarjeta 2: Estudiante 2 -->
            <div class="pi-concept-card position-accent" id="pi-card-2">
              <span style="font-size: 0.7rem; text-transform: uppercase; font-weight: bold; color: #ef4444;" id="pi-badge-2">Posición de Estudiante B</span>
              <h4 id="pi-title-2">"¡No, yo lo necesito el viernes de 9 a 11 am!"</h4>
              <p id="pi-desc-2">Postura contraria que choca directamente. Genera un juego distributivo donde uno debe ganar y el otro ceder.</p>
              <div class="example" id="pi-ex-2"><strong>Consecuencia:</strong> Negociación distributiva competitiva de suma cero.</div>
            </div>
          </div>
        </div>
      </div>

      <!-- LAS CUATRO HERRAMIENTAS COLABORATIVAS -->
      <div class="card">
        <h3>🛠️ Las 4 Herramientas de la Negociación Colaborativa</h3>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;">
          Para llevar a cabo una negociación integradora requerimos dominar estos cuatro pilares conceptuales, comunicativos y de actitud.
        </p>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem;">
          ${toolsHtml}
        </div>
      </div>

      <!-- 8 ESTRATEGIAS GANAR-GANAR PRÁCTICAS -->
      <div class="card">
        <h3>📋 8 Estrategias Prácticas Ganar-Ganar</h3>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;">
          Principios operativos directamente extraídos de la última sección de las diapositivas de estudio.
        </p>
        <ul style="list-style: none; padding: 0;">
          ${winWinHtml}
        </ul>
      </div>
    `;

    // Lógica del Separador Posición vs Interés
    const btnPos = document.getElementById("btn-pi-pos");
    const btnInt = document.getElementById("btn-pi-int");
    const card1 = document.getElementById("pi-card-1");
    const card2 = document.getElementById("pi-card-2");
    
    const badge1 = document.getElementById("pi-badge-1");
    const title1 = document.getElementById("pi-title-1");
    const desc1 = document.getElementById("pi-desc-1");
    const ex1 = document.getElementById("pi-ex-1");

    const badge2 = document.getElementById("pi-badge-2");
    const title2 = document.getElementById("pi-title-2");
    const desc2 = document.getElementById("pi-desc-2");
    const ex2 = document.getElementById("pi-ex-2");

    btnPos.addEventListener("click", () => {
      btnPos.classList.add("active");
      btnInt.classList.remove("active");
      card1.className = "pi-concept-card position-accent";
      card2.className = "pi-concept-card position-accent";
      
      badge1.textContent = "Posición de Estudiante A";
      badge1.style.color = "#ef4444";
      title1.textContent = `"Quiero el salón toda la mañana del viernes"`;
      desc1.textContent = "La demanda inicial es cerrada y no ofrece opciones de salida. Si el Estudiante B la rechaza, se genera un estancamiento inmediato.";
      ex1.innerHTML = "<strong>Características:</strong> Rígida, Punto de partida inicial, Dificulta el mutuo acuerdo.";

      badge2.textContent = "Posición de Estudiante B";
      badge2.style.color = "#ef4444";
      title2.textContent = `"¡No, yo lo necesito el viernes de 9 a 11 am!"`;
      desc2.textContent = "Postura contraria que choca directamente. Genera un juego distributivo donde uno debe ganar y el otro ceder.";
      ex2.innerHTML = "<strong>Consecuencia:</strong> Negociación distributiva competitiva de suma cero.";
      
      playSynthesizedSound("pomoClick");
    });

    btnInt.addEventListener("click", () => {
      btnPos.classList.remove("active");
      btnInt.classList.add("active");
      card1.className = "pi-concept-card interest-accent";
      card2.className = "pi-concept-card interest-accent";
      
      badge1.textContent = "Interés Real de Estudiante A";
      badge1.style.color = "#10b981";
      title1.textContent = `"Necesito terminar mi presentación grupal antes de mi clase de las 11 am"`;
      desc1.textContent = "Al plantear la necesidad oculta de fondo, se abren alternativas flexibles. El salón no es lo único; el factor clave es el horario.";
      ex1.innerHTML = "<strong>Características:</strong> Flexible, Basada en necesidades reales, Permite la creatividad.";

      badge2.textContent = "Interés Real de Estudiante B";
      badge2.style.color = "#10b981";
      title2.textContent = `"Necesito un proyector libre para probar las diapositivas de mi tesis de 9 a 10 am"`;
      desc2.textContent = "Al transparentar el interés, se descubre que no hay conflicto real: uno requiere el salón libre y el otro solo probar su proyector un rato temprano.";
      ex2.innerHTML = "<strong>Solución Colaborativa:</strong> Compartir salón de 9 a 10 am y dejarlo libre para A después de las 10 am. ¡Ambos ganan!";
      
      playSynthesizedSound("pomoClick");
    });
  }

  // ==========================================
  // VISTA: FLASHCARDS DE REPETICIÓN
  // ==========================================
  let currentCardIndex = 0;

  function renderFlashcards() {
    const list = STUDY_DATA.flashcards;
    
    dynamicContent.innerHTML = `
      <div class="flashcards-layout">
        <div class="card animate-fade" style="text-align: center; width: 100%; margin-bottom: 0.5rem;">
          <h3>🃏 Tarjetas de Repetición Activa</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;">
            Haz click en la tarjeta para voltearla y verificar la respuesta teórica. Califícate para sumar XP.
          </p>
        </div>

        <div class="flashcard-3d-scene">
          <div class="flashcard-card" id="flashcard-card">
            
            <div class="flashcard-face flashcard-front">
              <span class="category" id="fc-category">Cargando...</span>
              <h3 class="question" id="fc-question">Cargando pregunta...</h3>
              <span class="hint"><i class="fa-solid fa-rotate"></i> Click para voltear tarjeta</span>
            </div>

            <div class="flashcard-face flashcard-back">
              <span class="answer-title">Respuesta Correcta:</span>
              <p class="answer" id="fc-answer">Cargando respuesta...</p>
              <span class="hint" style="bottom: 1.5rem;"><i class="fa-solid fa-rotate"></i> Click para volver a la pregunta</span>
            </div>

          </div>
        </div>

        <div class="flashcards-controls">
          <button class="flashcards-btn" id="fc-prev-btn" disabled><i class="fa-solid fa-arrow-left"></i></button>
          <span class="flashcard-progress-indicator" id="fc-progress">Tarjetas: 1 / 10</span>
          <button class="flashcards-btn" id="fc-next-btn"><i class="fa-solid fa-arrow-right"></i></button>
        </div>

        <!-- Botones de autoevaluación -->
        <div class="flashcard-action-buttons" id="fc-actions" style="display: none; animation: fade-in 0.4s ease;">
          <button class="action-btn btn-again" id="fc-again-btn">
            <i class="fa-solid fa-rotate-left"></i> Estudiar de nuevo (+5 XP)
          </button>
          <button class="action-btn btn-mastered" id="fc-master-btn">
            <i class="fa-solid fa-circle-check"></i> ¡Me lo sé perfectamente! (+20 XP)
          </button>
        </div>
      </div>
    `;

    const cardContainer = document.getElementById("flashcard-card");
    const prevBtn = document.getElementById("fc-prev-btn");
    const nextBtn = document.getElementById("fc-next-btn");
    const actionsBox = document.getElementById("fc-actions");

    cardContainer.addEventListener("click", () => {
      cardContainer.classList.toggle("is-flipped");
      
      // Mostrar botones de acción cuando se voltea al reverso por primera vez
      if (cardContainer.classList.contains("is-flipped")) {
        actionsBox.style.display = "flex";
      }
      playSynthesizedSound("pomoClick");
    });

    function updateCard() {
      const card = list[currentCardIndex];
      cardContainer.classList.remove("is-flipped");
      actionsBox.style.display = "none";

      document.getElementById("fc-category").textContent = `Categoría: ${card.category}`;
      document.getElementById("fc-question").textContent = card.question;
      document.getElementById("fc-answer").textContent = card.answer;

      document.getElementById("fc-progress").textContent = `${currentCardIndex + 1} / ${list.length}`;
      
      prevBtn.disabled = currentCardIndex === 0;
      nextBtn.disabled = currentCardIndex === list.length - 1;
    }

    prevBtn.addEventListener("click", () => {
      if (currentCardIndex > 0) {
        currentCardIndex--;
        updateCard();
      }
    });

    nextBtn.addEventListener("click", () => {
      if (currentCardIndex < list.length - 1) {
        currentCardIndex++;
        updateCard();
      }
    });

    // Acciones de autoevaluación
    document.getElementById("fc-again-btn").addEventListener("click", (e) => {
      e.stopPropagation(); // Evita re-voltear la tarjeta
      addXP(5);
      showNotification("+5 XP obtenidos. ¡Sigue practicando!");
      // Avanzar automáticamente si es posible
      goToNextCard();
    });

    document.getElementById("fc-master-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      const card = list[currentCardIndex];
      
      // Evitar acumular repetido en mastered
      if (!studentStats.masteredCards.includes(card.id)) {
        studentStats.masteredCards.push(card.id);
        saveStats();
      }
      addXP(20);
      showNotification("🌟 Tarjeta Dominada. ¡+20 XP!");
      goToNextCard();
    });

    function goToNextCard() {
      if (currentCardIndex < list.length - 1) {
        setTimeout(() => {
          currentCardIndex++;
          updateCard();
        }, 500);
      } else {
        showNotification("🎉 ¡Felicidades! Has completado todas las tarjetas del deck.");
      }
    }

    updateCard();
  }

  // ==========================================
  // VISTA: QUIZ ARENA (CUESTIONARIOS)
  // ==========================================
  let currentQuizIndex = 0;
  let quizScore = 0;
  let answeredQuestions = [];

  function renderQuiz() {
    const list = STUDY_DATA.quiz;
    
    // Resetear variables al iniciar
    currentQuizIndex = 0;
    quizScore = 0;
    answeredQuestions = [];

    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const list = STUDY_DATA.quiz;
    const q = list[currentQuizIndex];
    const progressPercent = (currentQuizIndex / list.length) * 100;

    let optionsHtml = "";
    q.options.forEach((opt, idx) => {
      optionsHtml += `
        <button class="quiz-option-btn" data-idx="${idx}">
          <div class="quiz-option-btn-check"><i class="fa-solid fa-check"></i></div>
          <span>${opt}</span>
        </button>
      `;
    });

    dynamicContent.innerHTML = `
      <div class="quiz-container">
        <div class="card animate-fade" style="margin-bottom: 1rem;">
          <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;">
            <span>Pregunta ${currentQuizIndex + 1} de ${list.length}</span>
            <span>Aciertos: ${quizScore}</span>
          </div>
          <div class="quiz-progress-bar-bg">
            <div class="quiz-progress-bar-fill" style="width: ${progressPercent}%;"></div>
          </div>
        </div>

        <div class="card quiz-card-content animate-fade">
          <h3>${q.question}</h3>
          
          <div class="quiz-options-list" id="quiz-options-box">
            ${optionsHtml}
          </div>

          <div id="quiz-explanation-panel"></div>

          <div class="quiz-footer">
            <button class="btn-primary" id="quiz-next-btn" style="display: none;">
              Siguiente Pregunta <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    `;

    const optButtons = document.querySelectorAll(".quiz-option-btn");
    const explanationPanel = document.getElementById("quiz-explanation-panel");
    const nextBtn = document.getElementById("quiz-next-btn");

    optButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const selectedIdx = parseInt(btn.getAttribute("data-idx"));
        
        // Bloquear todos los botones
        optButtons.forEach(b => b.disabled = true);
        
        if (selectedIdx === q.correct) {
          btn.classList.add("correct");
          quizScore++;
          playSynthesizedSound("success");
          addXP(25);
        } else {
          btn.classList.add("incorrect");
          // Resaltar la correcta
          optButtons[q.correct].classList.add("correct");
          playSynthesizedSound("error");
          addXP(5); // Pequeño XP de consolidación
        }

        // Mostrar explicación
        explanationPanel.innerHTML = `
          <div class="quiz-explanation-box">
            <h5>📚 Explicación Estratégica</h5>
            <p>${q.explanation}</p>
          </div>
        `;

        nextBtn.style.display = "inline-flex";
      });
    });

    nextBtn.addEventListener("click", () => {
      currentQuizIndex++;
      if (currentQuizIndex < list.length) {
        renderQuizQuestion();
      } else {
        renderQuizResults();
      }
    });
  }

  function renderQuizResults() {
    const list = STUDY_DATA.quiz;
    const finalScorePercent = Math.round((quizScore / list.length) * 100);
    const xpBonus = quizScore * 50; // 50 XP por respuesta correcta
    
    // Guardar record personal
    if (finalScorePercent > studentStats.quizHighscore) {
      studentStats.quizHighscore = finalScorePercent;
      saveStats();
    }

    addXP(xpBonus);

    let feedback = "";
    if (finalScorePercent >= 90) feedback = "🔥 ¡Negociador de Élite! Has dominado por completo la teoría y sabes neutralizar las tácticas más complejas.";
    else if (finalScorePercent >= 70) feedback = "⚡ ¡Estratega Competente! Entiendes los conceptos, pero debes prestar atención a los detalles operativos.";
    else feedback = "📚 Sigue estudiando. Te conviene repasar las diapositivas de Thomas-Kilmann y Tácticas de Negociación.";

    dynamicContent.innerHTML = `
      <div class="quiz-container">
        <div class="card quiz-results-card animate-fade">
          <h2>Resultados de Cuestionario</h2>
          
          <div class="result-circle-svg-wrapper">
            <svg width="140" height="140" viewBox="0 0 140 140">
              <circle cx="70" cy="70" r="60" fill="none" stroke="var(--border-color)" stroke-width="8"></circle>
              <circle cx="70" cy="70" r="60" fill="none" stroke="var(--accent-color)" stroke-width="8"
                      stroke-dasharray="377" stroke-dashoffset="${377 - (377 * finalScorePercent / 100)}" 
                      stroke-linecap="round" style="transform: rotate(-90deg); transform-origin: center; transition: stroke-dashoffset 1s ease;"></circle>
            </svg>
            <div class="result-percentage">${finalScorePercent}%</div>
          </div>

          <div>
            <h3>Obtuviste ${quizScore} de ${list.length} correctas</h3>
            <p style="margin-top: 0.5rem; color: var(--text-muted);">${feedback}</p>
          </div>

          <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-color); padding: 1rem; border-radius: 8px; width: 100%;">
            <strong>🏆 Bonificación Obtenida:</strong> +${xpBonus} XP añadidos a tu perfil.
          </div>

          <button class="btn-primary" id="quiz-retry-btn">
            Tomar Cuestionario Nuevamente
          </button>
        </div>
      </div>
    `;

    document.getElementById("quiz-retry-btn").addEventListener("click", () => {
      renderQuiz();
    });
  }

  // ==========================================
  // VISTA: SIMULADOR DE CASOS PRÁCTICOS
  // ==========================================
  let activeCase = null;
  let currentCaseStepIndex = 0;
  
  // Métricas del juego de rol
  let simMetrics = {
    assertiveness: 50,
    cooperation: 50,
    relation: 50,
    agreement: 0
  };

  function renderSimulador() {
    const list = STUDY_DATA.cases;
    
    let gridHtml = "";
    list.forEach(c => {
      const isCompleted = studentStats.completedCases.includes(c.id);
      const badgeHtml = isCompleted ? `<span style="background: #10b981; color: #fff; border-color: #10b981;">Completado <i class="fa-solid fa-circle-check"></i></span>` : `<span>Estudiar caso</span>`;
      
      gridHtml += `
        <div class="card case-select-card animate-fade" data-id="${c.id}">
          <div>
            <div class="case-card-header">
              ${badgeHtml}
            </div>
            <h3>${c.title}</h3>
            <p>${c.description}</p>
          </div>
          <div class="case-select-footer">
            <span>Rol: <strong class="case-select-role">${c.role}</strong></span>
            <button class="btn-primary" style="padding: 0.35rem 0.85rem; font-size: 0.8rem;">Iniciar Simulación</button>
          </div>
        </div>
      `;
    });

    dynamicContent.innerHTML = `
      <div class="card">
        <h2>Simulador de Casos Prácticos</h2>
        <p style="color: var(--text-muted); margin-top: 0.5rem;">
          Los casos reales peruanos incluidos en tu material de estudio transformados en simulaciones interactivas. Elige tus respuestas estratégicas para equilibrar la asertividad, la cooperación y la relación con la otra parte para lograr cerrar el trato.
        </p>
      </div>

      <div class="cases-selection-grid">
        ${gridHtml}
      </div>
    `;

    const caseCards = document.querySelectorAll(".case-select-card");
    caseCards.forEach(card => {
      card.addEventListener("click", () => {
        const caseId = card.getAttribute("data-id");
        startCaseSimulation(caseId);
      });
    });
  }

  function startCaseSimulation(caseId) {
    activeCase = STUDY_DATA.cases.find(c => c.id === caseId);
    currentCaseStepIndex = 0;
    
    // Resetear métricas a valores iniciales de negociación
    simMetrics = {
      assertiveness: 50,
      cooperation: 50,
      relation: 50,
      agreement: 10
    };

    renderSimulationStep();
  }

  function renderSimulationStep() {
    const step = activeCase.steps[currentCaseStepIndex];
    
    let optionsHtml = "";
    step.options.forEach((opt, idx) => {
      optionsHtml += `
        <button class="sim-option-btn" data-idx="${idx}">
          ${opt.text}
        </button>
      `;
    });

    dynamicContent.innerHTML = `
      <div class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 0.75rem; margin-bottom: 1rem;">
          <h3>Simulación: ${activeCase.title}</h3>
          <button class="btn-primary" id="btn-abort-sim" style="background: rgba(239,68,68,0.1); border-color: rgba(239,68,68,0.2); color: #ef4444; box-shadow: none; padding: 0.35rem 0.75rem; font-size: 0.8rem;">Abortar</button>
        </div>
        
        <div class="simulator-layout">
          <!-- PANEL DE LA HISTORIA -->
          <div class="sim-story-panel animate-fade">
            <div class="sim-intro-box">
              <h5>Tu Rol: ${activeCase.role}</h5>
              <p>${activeCase.introduction}</p>
            </div>
            
            <div class="sim-question-box">
              <h4>${step.question}</h4>
              <div class="sim-options-list" id="sim-options-box">
                ${optionsHtml}
              </div>
            </div>

            <div id="sim-step-feedback-box"></div>
          </div>

          <!-- PANEL DE MÉTRICAS -->
          <div class="sim-metrics-panel">
            <div class="card" style="margin-bottom: 0;">
              <h4 style="margin-bottom: 1rem; color: var(--accent-color);"><i class="fa-solid fa-sliders"></i> Indicadores de Negociación</h4>
              
              <div class="metric-bar-group" style="margin-bottom: 1rem;">
                <div class="metric-header">
                  <span>Asertividad (Tus metas)</span>
                  <span id="metric-val-assertive">${simMetrics.assertiveness}%</span>
                </div>
                <div class="metric-bar-bg">
                  <div class="metric-bar-fill bg-assertive" id="bar-assertive" style="width: ${simMetrics.assertiveness}%;"></div>
                </div>
              </div>

              <div class="metric-bar-group" style="margin-bottom: 1rem;">
                <div class="metric-header">
                  <span>Cooperación (Empatía)</span>
                  <span id="metric-val-cooperative">${simMetrics.cooperation}%</span>
                </div>
                <div class="metric-bar-bg">
                  <div class="metric-bar-fill bg-cooperative" id="bar-cooperative" style="width: ${simMetrics.cooperation}%;"></div>
                </div>
              </div>

              <div class="metric-bar-group" style="margin-bottom: 1rem;">
                <div class="metric-header">
                  <span>Relación de confianza</span>
                  <span id="metric-val-relation">${simMetrics.relation}%</span>
                </div>
                <div class="metric-bar-bg">
                  <div class="metric-bar-fill bg-relation" id="bar-relation" style="width: ${simMetrics.relation}%;"></div>
                </div>
              </div>

              <div class="metric-bar-group">
                <div class="metric-header">
                  <span>Probabilidad de Acuerdo</span>
                  <span id="metric-val-agreement">${simMetrics.agreement}%</span>
                </div>
                <div class="metric-bar-bg">
                  <div class="metric-bar-fill bg-agreement" id="bar-agreement" style="width: ${simMetrics.agreement}%;"></div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById("btn-abort-sim").addEventListener("click", () => {
      renderSimulador();
    });

    const optButtons = document.querySelectorAll(".sim-option-btn");
    const feedbackBox = document.getElementById("sim-step-feedback-box");

    optButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const optionIdx = parseInt(btn.getAttribute("data-idx"));
        const option = step.options[optionIdx];

        // Bloquear opciones
        optButtons.forEach(b => b.disabled = true);
        btn.style.borderColors = "var(--accent-color)";
        btn.style.background = "rgba(124,58,237,0.05)";

        // Actualizar métricas dinámicamente limitando a un rango de 0-100
        simMetrics.assertiveness = Math.max(0, Math.min(100, simMetrics.assertiveness + (option.metrics.assertiveness - 50) / 2));
        simMetrics.cooperation = Math.max(0, Math.min(100, simMetrics.cooperation + (option.metrics.cooperation - 50) / 2));
        simMetrics.relation = Math.max(0, Math.min(100, simMetrics.relation + option.metrics.relation));
        simMetrics.agreement = Math.max(0, Math.min(100, simMetrics.agreement + option.metrics.agreement));

        // Renderizar barras animadas
        updateSimMeters();

        // Mostrar retroalimentación
        feedbackBox.innerHTML = `
          <div class="sim-feedback-box animate-fade" style="margin-top: 1.5rem;">
            <h5>📢 Consecuencia del Enfoque</h5>
            <p>${option.feedback}</p>
            <button class="btn-primary" id="sim-btn-continue" style="margin-top: 1rem; float: right;">
              ${currentCaseStepIndex < activeCase.steps.length - 1 ? 'Siguiente paso' : 'Ver conclusión del trato'}
            </button>
            <div style="clear: both;"></div>
          </div>
        `;

        playSynthesizedSound("pomoClick");

        document.getElementById("sim-btn-continue").addEventListener("click", () => {
          currentCaseStepIndex++;
          if (currentCaseStepIndex < activeCase.steps.length) {
            renderSimulationStep();
          } else {
            renderSimulationEnding();
          }
        });
      });
    });
  }

  function updateSimMeters() {
    document.getElementById("metric-val-assertive").textContent = `${Math.round(simMetrics.assertiveness)}%`;
    document.getElementById("bar-assertive").style.width = `${simMetrics.assertiveness}%`;

    document.getElementById("metric-val-cooperative").textContent = `${Math.round(simMetrics.cooperation)}%`;
    document.getElementById("bar-cooperative").style.width = `${simMetrics.cooperation}%`;

    document.getElementById("metric-val-relation").textContent = `${Math.round(simMetrics.relation)}%`;
    document.getElementById("bar-relation").style.width = `${simMetrics.relation}%`;

    document.getElementById("metric-val-agreement").textContent = `${Math.round(simMetrics.agreement)}%`;
    document.getElementById("bar-agreement").style.width = `${simMetrics.agreement}%`;
  }

  function renderSimulationEnding() {
    let endingTitle = "";
    let endingDesc = "";
    let scoreMultiplier = 1;
    let iconClass = "";
    let colorHex = "";

    // Evaluar resultado de la negociación
    if (simMetrics.agreement >= 75 && simMetrics.relation >= 60) {
      // Final Ganar-Ganar Colaborativo
      endingTitle = "🏆 Conclusión: Acuerdo Integrativo Ganar-Ganar";
      endingDesc = "Has demostrado gran empatía y asertividad. Lograste resolver el problema estratégico ampliando el pastel del trato. La relación con la contraparte queda fortalecida para negocios futuros y se cubrieron las necesidades reales de ambas partes. ¡Excelente desempeño!";
      scoreMultiplier = 1.5;
      iconClass = "fa-solid fa-trophy";
      colorHex = "#10b981"; // verde
    } else if (simMetrics.agreement >= 55) {
      // Final de Compromiso o Ganar-Perder
      if (simMetrics.assertiveness > simMetrics.cooperation) {
        endingTitle = "⚔️ Conclusión: Acuerdo Distributivo Competitivo";
        endingDesc = "Lograste imponer tus metas principales, pero la contraparte quedó insatisfecha y con resentimiento (Yo Gano, Tú Pierdes). La relación a largo plazo quedó gravemente afectada, lo que podría generar boicots operativos futuros.";
        iconClass = "fa-solid fa-gavel";
        colorHex = "#f97316"; // naranja
      } else {
        endingTitle = "🤝 Conclusión: Acuerdo por Compromiso Rápido";
        endingDesc = "Ambas partes cedieron parcialmente a una solución intermedia para salir del paso. El trato se cerró rápido, pero quedaron necesidades inconclusas debajo de la mesa que generarán fricciones posteriores.";
        iconClass = "fa-solid fa-handshake";
        colorHex = "#3b82f6"; // azul
      }
    } else {
      // Estancamiento o Ruptura
      endingTitle = "❌ Conclusión: Ruptura y Estancamiento (Lose-Lose)";
      endingDesc = "La negociación fracasó por completo. La falta de flexibilidad o la evitación del conflicto causó que se rompieran los plazos. Se activarán las penalidades legales o financieras de los contratos originales y la relación está destruida.";
      scoreMultiplier = 0.5;
      iconClass = "fa-solid fa-triangle-exclamation";
      colorHex = "#ef4444"; // rojo
    }

    const xpWon = Math.round(150 * scoreMultiplier);
    addXP(xpWon);

    // Guardar caso como completado
    if (!studentStats.completedCases.includes(activeCase.id)) {
      studentStats.completedCases.push(activeCase.id);
      saveStats();
    }

    dynamicContent.innerHTML = `
      <div class="card quiz-results-card animate-fade" style="border-left: 5px solid ${colorHex};">
        <div style="font-size: 3rem; color: ${colorHex};"><i class="${iconClass}"></i></div>
        
        <h2>${endingTitle}</h2>
        <p style="font-size: 1.05rem; line-height: 1.5; max-width: 600px; margin: 0 auto; text-align: center;">${endingDesc}</p>
        
        <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-color); padding: 1.25rem; border-radius: 8px; width: 100%; max-width: 500px; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; text-align: left;">
          <div>
            <strong>Métricas Finales:</strong>
            <ul style="list-style: none; font-size: 0.85rem; color: var(--text-muted); padding: 0; margin-top: 0.25rem;">
              <li>Asertividad: ${Math.round(simMetrics.assertiveness)}%</li>
              <li>Cooperación: ${Math.round(simMetrics.cooperation)}%</li>
              <li>Relación: ${Math.round(simMetrics.relation)}%</li>
            </ul>
          </div>
          <div>
            <strong>Recompensa:</strong>
            <h3 style="color: var(--accent-secondary); margin-top: 0.25rem;">+${xpWon} XP</h3>
            <p style="font-size: 0.75rem; color: var(--text-muted);">Caso guardado en historial</p>
          </div>
        </div>

        <div style="display: flex; gap: 1rem;">
          <button class="btn-primary" id="btn-return-cases">Regresar a Selección de Casos</button>
          <button class="btn-primary" id="btn-retry-case" style="background: rgba(255,255,255,0.03); border-color: var(--border-color); color: var(--text-main); box-shadow: none;">Volver a Intentarlo</button>
        </div>
      </div>
    `;

    playSynthesizedSound("levelUp");

    document.getElementById("btn-return-cases").addEventListener("click", () => {
      renderSimulador();
    });

    document.getElementById("btn-retry-case").addEventListener("click", () => {
      startCaseSimulation(activeCase.id);
    });
  }

  // ==========================================
  // VISTA: ENFOQUE POMODORO
  // ==========================================
  let pomoTimerInterval = null;
  let pomoDuration = 25 * 60; // 25 min default
  let pomoTimeLeft = 25 * 60;
  let isTimerRunning = false;

  function renderPomodoro() {
    isTimerRunning = false;
    clearInterval(pomoTimerInterval);
    pomoTimeLeft = pomoDuration;
    
    dynamicContent.innerHTML = `
      <div class="card">
        <h2>Temporizador de Enfoque Pomodoro</h2>
        <p style="color: var(--text-muted); margin-top: 0.5rem;">
          La técnica Pomodoro te ayuda a estudiar con concentración pura durante bloques de 25 minutos sin interrupciones, seguidos de 5 minutos de descanso.
        </p>
      </div>

      <div class="card">
        <div class="pomodoro-layout">
          
          <!-- CONTENEDOR TEMPORIZADOR CIRCULAR -->
          <div class="pomodoro-timer-wrapper animate-fade">
            <div class="timer-circle-svg-container">
              <svg width="240" height="240" viewBox="0 0 240 240">
                <circle cx="120" cy="120" r="110" fill="none" stroke="var(--border-color)" stroke-width="8"></circle>
                <circle cx="120" cy="120" r="110" fill="none" stroke="var(--accent-color)" stroke-width="8"
                        id="timer-stroke-fill" stroke-dasharray="691" stroke-dashoffset="0" 
                        stroke-linecap="round" style="transform: rotate(-90deg); transform-origin: center; transition: stroke-dashoffset 0.3s ease;"></circle>
              </svg>
              <div class="timer-time-display" id="pomo-clock">25:00</div>
            </div>
            
            <div class="timer-status-text" id="pomo-status">Bloque de Concentración</div>

            <div class="timer-controls">
              <button class="timer-btn" id="pomo-btn-play">
                <i class="fa-solid fa-play"></i> Iniciar
              </button>
              <button class="timer-btn" id="pomo-btn-reset">
                <i class="fa-solid fa-arrow-rotate-right"></i> Reiniciar
              </button>
            </div>
          </div>

          <!-- AJUSTES DE INTERVALOS -->
          <div class="pomodoro-settings">
            <h4>Ajustar Temporizador</h4>
            <div class="pomo-preset-list">
              <button class="pomo-preset-btn active" data-min="25">Concentración (25m)</button>
              <button class="pomo-preset-btn" data-min="5">Descanso Corto (5m)</button>
              <button class="pomo-preset-btn" data-min="15">Descanso Largo (15m)</button>
            </div>

            <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-color); padding: 1rem; border-radius: 8px; margin-top: 1rem;">
              <h5>🎧 Generador Ambiental Integrado</h5>
              <p style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.5rem;">Haz sonar ruido blanco para enmascarar distracciones externas.</p>
              <button class="timer-btn" id="btn-toggle-noise" style="width: 100%; justify-content: center; font-size: 0.8rem;">
                <i class="fa-solid fa-volume-high"></i> Iniciar Ruido Blanco Lofi
              </button>
            </div>
          </div>

        </div>
      </div>
    `;

    const playBtn = document.getElementById("pomo-btn-play");
    const resetBtn = document.getElementById("pomo-btn-reset");
    const clockText = document.getElementById("pomo-clock");
    const strokeFill = document.getElementById("timer-stroke-fill");
    const statusText = document.getElementById("pomo-status");
    const presetButtons = document.querySelectorAll(".pomo-preset-btn");

    function updateClockDisplay() {
      const minutes = Math.floor(pomoTimeLeft / 60);
      const seconds = pomoTimeLeft % 60;
      clockText.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      
      // Actualizar offset del SVG (circunferencia = 2 * PI * r = 2 * 3.14159 * 110 = 691)
      const offset = 691 - (691 * pomoTimeLeft) / pomoDuration;
      strokeFill.style.strokeDashoffset = offset;
    }

    function toggleTimer() {
      if (isTimerRunning) {
        // Pausar
        clearInterval(pomoTimerInterval);
        isTimerRunning = false;
        playBtn.innerHTML = `<i class="fa-solid fa-play"></i> Iniciar`;
      } else {
        // Correr
        isTimerRunning = true;
        playBtn.innerHTML = `<i class="fa-solid fa-pause"></i> Pausar`;
        
        pomoTimerInterval = setInterval(() => {
          if (pomoTimeLeft > 0) {
            pomoTimeLeft--;
            updateClockDisplay();
          } else {
            // Terminado
            clearInterval(pomoTimerInterval);
            isTimerRunning = false;
            playBtn.innerHTML = `<i class="fa-solid fa-play"></i> Iniciar`;
            playSynthesizedSound("alarm");
            
            // Recompensa si fue sesión de concentración
            if (pomoDuration === 25 * 60) {
              addXP(50);
              studentStats.totalPomodoros += 1;
              saveStats();
              showNotification("🍅 ¡Pomodoro completado! Has ganado +50 XP y sumado enfoque.");
            }
          }
        }, 1000);
      }
      playSynthesizedSound("pomoClick");
    }

    playBtn.addEventListener("click", toggleTimer);
    
    resetBtn.addEventListener("click", () => {
      clearInterval(pomoTimerInterval);
      isTimerRunning = false;
      pomoTimeLeft = pomoDuration;
      playBtn.innerHTML = `<i class="fa-solid fa-play"></i> Iniciar`;
      updateClockDisplay();
      playSynthesizedSound("pomoClick");
    });

    presetButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        presetButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        const minutes = parseInt(btn.getAttribute("data-min"));
        pomoDuration = minutes * 60;
        pomoTimeLeft = pomoDuration;
        
        if (minutes === 25) {
          statusText.textContent = "Bloque de Concentración";
        } else {
          statusText.textContent = "Intervalo de Descanso";
        }
        
        clearInterval(pomoTimerInterval);
        isTimerRunning = false;
        playBtn.innerHTML = `<i class="fa-solid fa-play"></i> Iniciar`;
        updateClockDisplay();
        playSynthesizedSound("pomoClick");
      });
    });

    // Ruido blanco usando Web Audio API
    let noiseSource = null;
    const noiseBtn = document.getElementById("btn-toggle-noise");

    function toggleNoise() {
      initAudio();
      if (!audioCtx) return;

      if (noiseSource) {
        noiseSource.stop();
        noiseSource = null;
        noiseBtn.innerHTML = `<i class="fa-solid fa-volume-high"></i> Iniciar Ruido Blanco Lofi`;
      } else {
        // Generar buffer de ruido blanco
        const bufferSize = 2 * audioCtx.sampleRate;
        const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        noiseSource = audioCtx.createBufferSource();
        noiseSource.buffer = noiseBuffer;
        noiseSource.loop = true;

        // Crear filtro pasabajos para hacerlo sonar "lofi" y no chillón (ruido rosa/marrón sintético)
        const filter = audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(400, audioCtx.currentTime); // Frecuencia de corte baja
        
        const noiseGain = audioCtx.createGain();
        noiseGain.gain.setValueAtTime(0.04, audioCtx.currentTime); // Volumen sutil

        noiseSource.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(audioCtx.destination);
        
        noiseSource.start();
        noiseBtn.innerHTML = `<i class="fa-solid fa-volume-xmark"></i> Detener Ruido Blanco`;
      }
      playSynthesizedSound("pomoClick");
    }

    noiseBtn.addEventListener("click", toggleNoise);
    updateClockDisplay();
  }

  // ==========================================
  // UTILERÍAS DE TIEMPO
  // ==========================================
  function updateTime() {
    const timeDisplay = document.getElementById("live-time");
    if (timeDisplay) {
      const now = new Date();
      // Formato: YYYY-MM-DD HH:MM:SS
      const y = now.getFullYear();
      const m = (now.getMonth() + 1).toString().padStart(2, '0');
      const d = now.getDate().toString().padStart(2, '0');
      const hh = now.getHours().toString().padStart(2, '0');
      const mm = now.getMinutes().toString().padStart(2, '0');
      const ss = now.getSeconds().toString().padStart(2, '0');
      timeDisplay.textContent = `${y}-${m}-${d} ${hh}:${mm}:${ss}`;
    }
  }

  setInterval(updateTime, 1000);
  updateTime();

  function getTodayDateString() {
    const d = new Date();
    return `${d.getFullYear()}-${(d.getMonth()+1).toString().padStart(2,'0')}-${d.getDate().toString().padStart(2,'0')}`;
  }

  function getYesterdayDateString() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${(d.getMonth()+1).toString().padStart(2,'0')}-${d.getDate().toString().padStart(2,'0')}`;
  }

  // ==========================================
  // MANEJO DE TEMA DINÁMICO
  // ==========================================
  const themeSelect = document.getElementById("theme-select");
  
  // Cargar tema guardado
  const savedTheme = localStorage.getItem("negocia_master_theme") || "theme-dark-sleek";
  document.body.className = savedTheme;
  themeSelect.value = savedTheme;

  themeSelect.addEventListener("change", (e) => {
    const selected = e.target.value;
    document.body.className = selected;
    localStorage.setItem("negocia_master_theme", selected);
    playSynthesizedSound("pomoClick");
  });

  // ==========================================
  // INICIALIZACIÓN
  // ==========================================
  loadStats();
  // Cargar dashboard al iniciar
  renderView("dashboard");
});
