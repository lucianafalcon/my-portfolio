const translations = {
  en: {
    page_title: "Luciana Falcon",
    about_page_title: "About — Luciana Falcon",
    nav_projects: "Projects",
    nav_about: "About",

    p1_title: "ECG filter",
    p1_desc: "noise removal for cardiac monitoring",
    p1_link_pdf: "Read full report →",
    p1_link_gh: "Code on GitHub →",
    p1_detail_1:
      "The designed Twin-T Notch filter is a band-reject filter cascaded with a low-pass stage. Its main function is to eliminate a specific frequency at 79.5 Hz, allowing the rest of the signal to pass while attenuating frequencies above ~955 Hz due to the low-pass response.",
    p1_detail_2:
      "This type of filter is particularly useful in cardiac monitoring devices, such as electrocardiographs (ECG), where power line interference or muscle noise can degrade signal quality. By tuning the notch components, the signal can be cleaned—enhancing monitoring accuracy and diagnostic reliability.",
    p1_detail_3:
      "Validated analytically via Laplace, simulated in MATLAB and LTspice, and fabricated on a custom PCB using TL081 op-amps. On the bench, the physical circuit attenuated the notch down to -10.88 dB at 65 Hz (vs. -29 dB simulated at 79.5 Hz) due to real component tolerances.",
    p1_caption: "",

    p2_title: "Quantum Random Walks",
    p2_desc: "SKW search algorithm for critical nodes in neural networks",
    p2_tag: "Quantum · Qiskit",
    p2_preview:
      "3D hypercube (N = 8) search with O(√N) speedup, boosting target node probability from 12.5% to 34.7%.",
    p2_fig: "fig. 2 · SKW · OpenQASM 3.0",

    p3_title: "EMG Embedded System",
    p3_desc: "real-time muscle monitoring with STM32",
    p3_link_pdf: "Read full report →",
    p3_link_gh: "Code on GitHub →",
    p3_detail_1:
      "This real-world system captures and processes muscle signals, electromyography or EMG, in real time using sensors and non-invasive surface electrodes. Built on an STM32 microcontroller, it reads activity from two muscle channels and filters out noise to detect each contraction accurately and reliably.",
    p3_detail_2:
      "Engineered to be fast and energy-efficient, the complete system runs directly on real hardware with instant response—detecting muscle contractions in real time without noticeable delay.",
    p3_detail_3:
      "Designed for human-machine interfaces, rehabilitation, and prosthetic control, the system bridges local feedback with remote monitoring. Processed data is displayed on a 16x2 LCD with guided user calibration and buzzer alerts, while an ESP32 streams both channels wirelessly over WiFi via WebSockets to a live HTML/JavaScript dashboard.",

    p4_title: "EMG Signal Analysis",
    p4_desc: "statistical characterization and state classification in Python",
    p4_tag: "Biosignals · Data",
    p4_action: "view ↗",
    p4_heading: "1 kHz EMG dataset & ML.",
    p4_preview:
      "RMS, variance, and window-based features to distinguish rest vs. contraction for rehabilitation systems.",
    about_title: "About",
    about_p1:
      "Hi, I'm Ciana. I'm an electronic engineer specializing in bioengineering, curious about understanding how things actually work—and about building them from scratch when they don't exist yet.",
    about_p2:
      "My background sits right where hardware, signals, and software collide: from low-level embedded systems and biosignals to IoT architectures, using AI as a partner to make things happen.",
    about_p3:
      "I'm interested in everything from turning complex, messy engineering problems into practical tools people can actually use, to prototyping, improving, and innovating on medical devices that support healthcare and rehabilitation.",
    about_p4: "If you'd like to talk or collaborate, feel free to reach out.",
    theme_label: "Dark mode",
    lang_prompt: "Change language",
  },
  es: {
    page_title: "Luciana Falcon",
    about_page_title: "Sobre mí — Luciana Falcon",
    nav_projects: "Proyectos",
    nav_about: "Sobre mí",

    p1_title: "Filtro ECG",
    p1_desc: "Limpieza de señal para monitoreo cardíaco",
    p1_link_pdf: "Ver informe completo →",
    p1_link_gh: "Código en GitHub →",
    p1_detail_1:
      "El filtro Twin-T Notch diseñado es un filtro elimina-banda en cascada con una etapa pasa-bajos. Su función principal es eliminar una frecuencia específica de 79.5 Hz, dejando pasar el resto de la señal mientras atenúa frecuencias por encima de ~955 Hz gracias a la respuesta pasa-bajos.",
    p1_detail_2:
      "Este tipo de filtro es particularmente útil en dispositivos de monitoreo cardíaco, como los electrocardiógrafos (ECG), donde la interferencia de línea o el ruido muscular pueden degradar la calidad de la señal. Al ajustar los componentes del notch, la señal se limpia, mejorando la precisión del monitoreo y la confiabilidad del diagnóstico.",
    p1_detail_3:
      "Validado analíticamente mediante Laplace, simulado en MATLAB y LTspice, y fabricado en un PCB propio usando amplificadores operacionales TL081. En el banco de pruebas, el circuito físico atenuó el notch hasta -10.88 dB en 65 Hz (vs. -29 dB simulados en 79.5 Hz) debido a las tolerancias reales de los componentes.",
    p1_caption: "",

    p2_title: "Quantum Random Walks",
    p2_desc: "búsqueda de nodos críticos en redes neuronales (SKW)",
    p2_tag: "Cuántica · Qiskit",
    p2_preview:
      "Búsqueda en hipercubo 3D (N = 8) con aceleración O(√N), llevando el nodo objetivo de 12.5% a 34.7%.",
    p2_fig: "fig. 2 · SKW · OpenQASM 3.0",

    p3_title: "Sistema Embebido EMG",
    p3_desc: "monitoreo muscular en tiempo real con STM32",
    p3_link_pdf: "Ver informe completo →",
    p3_link_gh: "Código en GitHub →",
    p3_detail_1:
      "Este sistema real captura y procesa señales musculares, electromiografía o EMG, en tiempo real mediante sensores y electrodos superficiales no invasivos Desarrollado sobre un microcontrolador STM32, lee la actividad de dos canales musculares y filtra el ruido para detectar cada contracción de forma precisa y confiable.",
    p3_detail_2:
      "Diseñado para ser rápido y eficiente en energía, el sistema completo funciona directamente en hardware real con respuesta instantánea, detectando las contracciones musculares en tiempo real sin demoras perceptibles.",
    p3_detail_3:
      "Diseñado para interfaces humano-máquina, rehabilitación y control protésico, el sistema integra retroalimentación local con monitoreo remoto. Los datos procesados se muestran en un display LCD 16x2 con calibración guiada para el usuario y alertas por buzzer, mientras un ESP32 transmite ambos canales de forma inalámbrica por WiFi mediante WebSockets hacia un dashboard en vivo en HTML/JavaScript.",

    p4_title: "Análisis de Señal EMG",
    p4_desc: "caracterización estadística y clasificación en Python",
    p4_tag: "Bioseñales · Datos",
    p4_action: "ver ↗",
    p4_heading: "Dataset EMG a 1 kHz y ML.",
    p4_preview:
      "RMS, varianza y métricas por ventana para distinguir reposo y contracción en rehabilitación.",
    about_title: "Sobre mí",
    about_p1:
      "Hola, soy Ciana. Soy ingeniera electrónica especializada en bioingeniería, curiosa por entender cómo funcionan realmente las cosas y por construirlas desde cero cuando todavía no existen.",
    about_p2:
      "Mi perfil vive justo donde se cruzan el hardware, las señales y el software: desde sistemas embebidos de bajo nivel y bioseñales hasta arquitecturas IoT, usando la IA como socia para hacer que las cosas pasen.",
    about_p3:
      "Me interesa desde convertir problemas de ingeniería complejos y caóticos en herramientas prácticas que la gente pueda usar de verdad, hasta prototipar, mejorar e innovar equipos médicos que acompañen la salud y la rehabilitación.",
    about_p4: "Si querés charlar o colaborar, escribime sin problema.",
    theme_label: "Modo oscuro",
    lang_prompt: "Cambiar idioma",
  },
};

const langSelect = document.getElementById("lang-select");
const themeToggle = document.getElementById("theme-toggle");

function setLanguage(lang) {
  document.documentElement.lang = lang;
  const isAbout = window.location.pathname.includes("about");
  document.title = isAbout
    ? translations[lang].about_page_title
    : translations[lang].page_title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  if (langSelect) langSelect.value = lang;
  localStorage.setItem("lang", lang);
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "night") {
  document.body.classList.add("night");
  if (themeToggle) themeToggle.checked = true;
}

const savedLang = localStorage.getItem("lang") || "en";
setLanguage(savedLang);

if (langSelect) {
  langSelect.addEventListener("change", (e) => setLanguage(e.target.value));
}

if (themeToggle) {
  themeToggle.addEventListener("change", () => {
    const isNight = themeToggle.checked;
    document.body.classList.toggle("night", isNight);
    localStorage.setItem("theme", isNight ? "night" : "day");
  });
}
