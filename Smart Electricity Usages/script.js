/* ================================================
   SMARTMETER NG — MAIN SCRIPT
   ================================================ */

"use strict";

// ============= GLOBAL STATE =============
const AppState = {
  tariff: 75,
  currency: "₦",
  darkMode: true,
  appliances: [],
  usageChart: null,
  meterAnalyzed: false,
};

// ============= UTILITY =============
const $ = (id) => document.getElementById(id);
const $q = (sel) => document.querySelector(sel);
const $qa = (sel) => document.querySelectorAll(sel);

function formatNum(n, dec = 2) {
  return parseFloat(n).toFixed(dec);
}
function formatCurrency(n) {
  return `${AppState.currency}${parseFloat(n).toLocaleString("en-NG", { minimumFractionDigits: 2 })}`;
}
function animateValue(el, from, to, dur = 1200, suffix = "", dec = 0) {
  if (!el) return;
  const start = performance.now();
  const update = (now) => {
    const t = Math.min((now - start) / dur, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    const val = from + (to - from) * ease;
    el.textContent = formatNum(val, dec) + suffix;
    if (t < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// ============= LOAD SETTINGS FROM STORAGE =============
function loadSettings() {
  try {
    const s = localStorage.getItem("smartmeter_settings");
    if (s) {
      const parsed = JSON.parse(s);
      AppState.tariff = parsed.tariff || 75;
      AppState.currency = parsed.currency || "₦";
      AppState.darkMode =
        parsed.darkMode !== undefined ? parsed.darkMode : true;
    }
  } catch (e) {}
  applyTheme();
  initThemeToggle();
}

// ============= THEME TOGGLE INITIALIZATION =============
function initThemeToggle() {
  const darkToggle = $("darkModeToggle");
  if (darkToggle) {
    darkToggle.checked = AppState.darkMode;
    darkToggle.addEventListener("change", () => {
      AppState.darkMode = darkToggle.checked;
      applyTheme();
      saveSettingsToStorage();
    });
  }
}

function saveSettingsToStorage() {
  try {
    localStorage.setItem(
      "smartmeter_settings",
      JSON.stringify({
        tariff: AppState.tariff,
        currency: AppState.currency,
        darkMode: AppState.darkMode,
      }),
    );
  } catch (e) {}
}

function applyTheme() {
  if (AppState.darkMode) {
    document.body.classList.remove("light-mode");
  } else {
    document.body.classList.add("light-mode");
  }
}

// ============= NAVBAR / HAMBURGER =============
function initNavbar() {
  const hamburger = $("hamburger");
  const mobileMenu = $("mobileMenu");
  if (!hamburger) return;
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    mobileMenu.classList.toggle("open");
  });
  document.addEventListener("click", (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      hamburger.classList.remove("open");
      mobileMenu.classList.remove("open");
    }
  });
}

// ============= PARTICLE ANIMATION =============
function initParticles() {
  const container = $("heroParticles");
  if (!container) return;
  for (let i = 0; i < 28; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      animation-duration: ${Math.random() * 6 + 4}s;
      animation-delay: ${Math.random() * 8}s;
    `;
    container.appendChild(p);
  }
}

// ============= COUNTER ANIMATION (LANDING) =============
function initCounters() {
  const stats = $qa("[data-target]");
  if (!stats.length) return;
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target);
          animateValue(el, 0, target, 1600, "", 0);
          obs.unobserve(el);
        }
      });
    },
    { threshold: 0.5 },
  );
  stats.forEach((s) => obs.observe(s));
}

// ============= MODAL POPUP =============
function showModal(title, message, icon = "❌", action = null) {
  const modal = $("errorModal");
  const titleEl = $("modalTitle");
  const messageEl = $("modalMessage");
  const iconEl = $("modalIcon");
  const primaryBtn = $("modalPrimaryBtn");
  const secondaryBtn = $("modalSecondaryBtn");
  const closeBtn = $("modalClose");

  if (!modal) return;

  titleEl.textContent = title;
  messageEl.textContent = message;
  iconEl.textContent = icon;

  // Reset button states
  primaryBtn.textContent = "Try Again";
  secondaryBtn.style.display = "none";
  primaryBtn.style.display = "block";

  // Clear previous event listeners
  primaryBtn.onclick = null;
  secondaryBtn.onclick = null;

  // Add close functionality
  closeBtn.onclick = () => {
    modal.classList.remove("active");
  };

  modal.onclick = (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
    }
  };

  // Handle action buttons
  if (action && action.type === "signup") {
    primaryBtn.textContent = "Go to Sign Up";
    primaryBtn.onclick = () => {
      window.location.href = "signup.html";
    };
  } else {
    primaryBtn.onclick = () => {
      modal.classList.remove("active");
    };
  }

  modal.classList.add("active");
}

// ============= LOGIN PAGE =============
function initLogin() {
  const form = $("loginForm");
  if (!form) return;
  const loginBtn = $("loginBtn");
  const btnText = form.querySelector(".btn-text");
  const btnLoader = form.querySelector(".btn-loader");
  const toggleBtn = $("togglePass");
  const passInput = $("loginPassword");

  if (toggleBtn && passInput) {
    toggleBtn.addEventListener("click", () => {
      passInput.type = passInput.type === "password" ? "text" : "password";
      toggleBtn.textContent = passInput.type === "password" ? "👁️" : "🙈";
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("loginEmail").value.trim();
    const pass = $("loginPassword").value;
    let valid = true;

    if (!email || !email.includes("@")) {
      $("emailError").textContent = "Please enter a valid email address.";
      valid = false;
    } else {
      $("emailError").textContent = "";
    }

    if (!pass || pass.length < 4) {
      $("passError").textContent = "Password must be at least 4 characters.";
      valid = false;
    } else {
      $("passError").textContent = "";
    }

    if (!valid) return;

    // Check credentials against stored user data
    try {
      const userData = JSON.parse(localStorage.getItem("smartmeter_user"));

      // Check if user has signed up before
      if (!userData) {
        showModal(
          "Account Not Found",
          "You haven't created an account yet. Click the button below to get started!",
          "🚀",
          { type: "signup" },
        );
        return;
      }

      if (userData.email === email && userData.password === pass) {
        // Valid credentials
        btnText.style.display = "none";
        btnLoader.style.display = "inline";
        loginBtn.disabled = true;

        // Save logged-in user to session
        localStorage.setItem(
          "smartmeter_loggedIn",
          JSON.stringify({
            email: email,
            name: userData.name,
            loginTime: new Date().toISOString(),
          }),
        );

        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 1800);
      } else {
        // Invalid credentials
        showModal(
          "Invalid Credentials",
          "The email or password you entered is incorrect. Please try again.",
          "🔐",
        );
        $("passError").textContent = "Invalid email or password.";
      }
    } catch (e) {
      showModal(
        "Account Not Found",
        "You haven't created an account yet. Click the button below to get started!",
        "🚀",
        { type: "signup" },
      );
    }
  });
}

// ============= SIGNUP PAGE =============
function initSignup() {
  const form = $("signupForm");
  if (!form) return;

  const signupBtn = $("signupBtn");
  const btnText = form.querySelector(".btn-text");
  const btnLoader = form.querySelector(".btn-loader");
  const toggleBtn1 = $("togglePass1");
  const toggleBtn2 = $("togglePass2");
  const passInput = $("signupPassword");
  const confirmPassInput = $("signupConfirmPassword");

  // Toggle password visibility
  if (toggleBtn1 && passInput) {
    toggleBtn1.addEventListener("click", () => {
      passInput.type = passInput.type === "password" ? "text" : "password";
      toggleBtn1.textContent = passInput.type === "password" ? "👁️" : "🙈";
    });
  }

  if (toggleBtn2 && confirmPassInput) {
    toggleBtn2.addEventListener("click", () => {
      confirmPassInput.type =
        confirmPassInput.type === "password" ? "text" : "password";
      toggleBtn2.textContent =
        confirmPassInput.type === "password" ? "👁️" : "🙈";
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = $("signupName").value.trim();
    const email = $("signupEmail").value.trim();
    const phone = $("signupPhone").value.trim();
    const password = $("signupPassword").value;
    const confirmPassword = $("signupConfirmPassword").value;
    const agreeTerms = $("agreeTerms").checked;

    let valid = true;

    // Validate name
    if (!name || name.length < 3) {
      $("nameError").textContent = "Name must be at least 3 characters.";
      valid = false;
    } else {
      $("nameError").textContent = "";
    }

    // Validate email
    if (!email || !email.includes("@")) {
      $("emailError").textContent = "Please enter a valid email address.";
      valid = false;
    } else {
      $("emailError").textContent = "";
    }

    // Validate phone
    if (!phone || phone.length < 10) {
      $("phoneError").textContent = "Please enter a valid phone number.";
      valid = false;
    } else {
      $("phoneError").textContent = "";
    }

    // Validate password
    if (!password || password.length < 6) {
      $("passError").textContent = "Password must be at least 6 characters.";
      valid = false;
    } else {
      $("passError").textContent = "";
    }

    // Validate confirm password
    if (password !== confirmPassword) {
      $("confirmPassError").textContent = "Passwords do not match.";
      valid = false;
    } else {
      $("confirmPassError").textContent = "";
    }

    // Validate terms
    if (!agreeTerms) {
      alert("Please agree to the Terms of Service and Privacy Policy.");
      valid = false;
    }

    if (!valid) return;

    // Save user data to localStorage
    try {
      const userData = {
        name: name,
        email: email,
        phone: phone,
        password: password,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("smartmeter_user", JSON.stringify(userData));
    } catch (e) {
      console.error("Failed to save user data:", e);
    }

    btnText.style.display = "none";
    btnLoader.style.display = "inline";
    signupBtn.disabled = true;

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1800);
  });
}

// ============= DASHBOARD =============
const APPLIANCES_DATA = [
  { name: "Air Conditioner", icon: "❄️", watts: 1500, hours: 8, qty: 1 },
  { name: "Refrigerator", icon: "🧊", watts: 150, hours: 24, qty: 1 },
  { name: "Television", icon: "📺", watts: 100, hours: 6, qty: 2 },
  { name: "Standing Fan", icon: "💨", watts: 75, hours: 10, qty: 3 },
  { name: "Electric Iron", icon: "🔧", watts: 1000, hours: 1, qty: 1 },
  { name: "Water Heater", icon: "🔥", watts: 3000, hours: 0.5, qty: 1 },
  { name: "Laptop", icon: "💻", watts: 65, hours: 8, qty: 2 },
  { name: "LED Bulbs (x6)", icon: "💡", watts: 120, hours: 8, qty: 1 },
];

function calcKwh(watts, hours, qty) {
  return (watts * hours * qty) / 1000;
}

function getStatus(kwh) {
  if (kwh >= 10) return ["High", "status-high"];
  if (kwh >= 3) return ["Medium", "status-med"];
  return ["Low", "status-low"];
}

function buildTable(data) {
  const tbody = $("applianceBody");
  if (!tbody) return;
  tbody.innerHTML = "";
  data.forEach((app, idx) => {
    const daily = calcKwh(app.watts, app.hours, app.qty);
    const monthlyCost = daily * 30 * AppState.tariff;
    const [statusLabel, statusClass] = getStatus(daily);
    const isTop = idx === 0;
    const tr = document.createElement("tr");
    if (isTop) tr.className = "row-danger";
    tr.innerHTML = `
      <td>${app.icon} ${app.name}</td>
      <td>${app.watts}W</td>
      <td>${app.hours}h</td>
      <td><strong>${formatNum(daily)} kWh</strong></td>
      <td>${formatCurrency(monthlyCost)}</td>
      <td><span class="status-badge ${statusClass}">${statusLabel}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

function buildCharts(data) {
  const dailyKwh = data.map((a) => calcKwh(a.watts, a.hours, a.qty));
  const labels = data.map((a) => a.name);
  const colors = [
    "#ff4757",
    "#00b4ff",
    "#2ed573",
    "#ffa502",
    "#a29bfe",
    "#fd79a8",
    "#00cec9",
    "#fdcb6e",
  ];

  // Bar Chart
  const barCtx = $("barChart");
  if (barCtx) {
    if (window._barChart) window._barChart.destroy();
    window._barChart = new Chart(barCtx, {
      type: "bar",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            label: "kWh",
            data: [18.2, 20.5, 17.8, 22.1, 19.6, 24.3, 21.0],
            backgroundColor: "rgba(0,180,255,0.7)",
            borderColor: "#00b4ff",
            borderWidth: 1,
            borderRadius: 6,
            borderSkipped: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: {
            grid: { color: "rgba(255,255,255,0.05)" },
            ticks: { color: "#8899bb" },
          },
          y: {
            grid: { color: "rgba(255,255,255,0.05)" },
            ticks: { color: "#8899bb" },
          },
        },
      },
    });
  }

  // Pie Chart
  const pieCtx = $("pieChart");
  if (pieCtx) {
    if (window._pieChart) window._pieChart.destroy();
    window._pieChart = new Chart(pieCtx, {
      type: "doughnut",
      data: {
        labels,
        datasets: [
          {
            data: dailyKwh,
            backgroundColor: colors,
            borderColor: "rgba(20,28,46,0.8)",
            borderWidth: 2,
            hoverOffset: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: "#8899bb",
              font: { size: 10 },
              padding: 10,
              boxWidth: 10,
            },
          },
        },
        cutout: "62%",
      },
    });
  }
}

function buildInsights(data) {
  const topApp = data[0];
  const topDaily = calcKwh(topApp.watts, topApp.hours, topApp.qty);
  const topPct = (
    (topDaily /
      data.reduce((s, a) => s + calcKwh(a.watts, a.hours, a.qty), 0)) *
    100
  ).toFixed(0);
  const saving = ((topApp.watts * 2) / 1000) * 7 * AppState.tariff;

  const mainEl = $("insightMain");
  if (mainEl) {
    mainEl.textContent = `Your ${topApp.name} consumes ~${topPct}% of your total energy. Reducing usage by 2 hours/day could save ${formatCurrency(saving)} weekly.`;
  }

  const tipsEl = $("insightTips");
  if (tipsEl) {
    const tips = [
      `💡 Switch your ${topApp.name} to a timer to auto-off after ${topApp.hours - 2} hours.`,
      `🌡️ Raise your AC temperature by 2°C to save ~10% more energy.`,
      `⏰ Run your Water Heater early morning — off-peak saves units.`,
    ];
    tipsEl.innerHTML = tips
      .map((t) => `<div class="tip-item">${t}</div>`)
      .join("");
  }
}

function buildRecharge(data) {
  const totalDaily = data.reduce(
    (s, a) => s + calcKwh(a.watts, a.hours, a.qty),
    0,
  );
  const units = 45.2;
  const daysLeft = Math.floor(units / totalDaily);
  const pct = Math.min(100, Math.round((daysLeft / 30) * 100));

  const fill = $("rechargeFill");
  const pctEl = $("rechargePercent");
  const textEl = $("rechargeText");

  if (fill)
    setTimeout(() => {
      fill.style.width = pct + "%";
    }, 200);
  if (pctEl) pctEl.textContent = pct + "%";
  if (textEl)
    textEl.textContent = `At your current usage of ${formatNum(totalDaily)} kWh/day, your ${units} kWh recharge will last approximately ${daysLeft} more days.`;
}

function buildKPIs(data) {
  const totalDaily = data.reduce(
    (s, a) => s + calcKwh(a.watts, a.hours, a.qty),
    0,
  );
  const units = 45.2;
  const monthlyCost = totalDaily * 30 * AppState.tariff;
  const daysLeft = Math.floor(units / totalDaily);

  setTimeout(() => {
    const kpiUnits = $("kpiUnits");
    const kpiDays = $("kpiDays");
    const kpiCost = $("kpiCost");
    const kpiToday = $("kpiToday");
    if (kpiUnits) animateValue(kpiUnits, 0, units, 1200, "", 1);
    if (kpiDays) animateValue(kpiDays, 0, daysLeft, 1000, "", 0);
    if (kpiToday) animateValue(kpiToday, 0, totalDaily, 1200, "", 2);
    if (kpiCost) {
      let start = 0;
      const end = monthlyCost;
      const dur = 1200;
      const startTime = performance.now();
      const tick = (now) => {
        const t = Math.min((now - startTime) / dur, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        kpiCost.textContent = formatCurrency(start + (end - start) * ease);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }, 300);
}

let sortedDesc = true;
function initDashboard() {
  // Initialize sidebar toggle
  const sidebar = $("sidebar");
  const mainContent = $("mainContent");
  const sidebarOverlay = $("sidebarOverlay");
  const meterIdInput = $("meterIdInput");

  // Sidebar toggle - simple: click menu to show, click anything to hide
  if (sidebar && sidebarOverlay) {
    const toggleBtn = document.querySelector(".sidebar-toggle");

    // Toggle sidebar when click menu icon
    if (toggleBtn) {
      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        sidebar.classList.toggle("active");
        sidebarOverlay.classList.toggle("active");
      });
    }

    // Hide sidebar when click overlay
    sidebarOverlay.addEventListener("click", () => {
      sidebar.classList.remove("active");
      sidebarOverlay.classList.remove("active");
    });

    // Hide sidebar when click nav items
    sidebar.querySelectorAll(".nav-item").forEach((item) => {
      item.addEventListener("click", () => {
        sidebar.classList.remove("active");
        sidebarOverlay.classList.remove("active");
      });
    });

    // Hide sidebar when click anywhere else
    document.addEventListener("click", (e) => {
      if (
        sidebar.classList.contains("active") &&
        !sidebar.contains(e.target) &&
        !document.querySelector(".sidebar-toggle").contains(e.target)
      ) {
        sidebar.classList.remove("active");
        sidebarOverlay.classList.remove("active");
      }
    });
  }

  if (!$("applianceBody")) return;

  let data = [...APPLIANCES_DATA].sort(
    (a, b) =>
      calcKwh(b.watts, b.hours, b.qty) - calcKwh(a.watts, a.hours, a.qty),
  );

  buildTable(data);
  buildCharts(data);
  buildInsights(data);
  buildRecharge(data);
  buildKPIs(data);
  initLiveTime();
  initNotification();

  const sortBtn = $("sortBtn");
  if (sortBtn) {
    sortBtn.addEventListener("click", () => {
      sortedDesc = !sortedDesc;
      data.sort((a, b) => {
        const diff =
          calcKwh(b.watts, b.hours, b.qty) - calcKwh(a.watts, a.hours, a.qty);
        return sortedDesc ? diff : -diff;
      });
      buildTable(data);
      sortBtn.textContent = sortedDesc
        ? "↕️ Sort by Usage"
        : "↕️ Sort Ascending";
    });
  }

  const analyzeBtn = $("analyzeBtn");
  if (analyzeBtn) {
    analyzeBtn.addEventListener("click", () => {
      const overlay = $("loadingOverlay");
      if (overlay) overlay.style.display = "flex";
      setTimeout(() => {
        if (overlay) overlay.style.display = "none";
        buildKPIs(data);
        buildInsights(data);
        buildRecharge(data);
        showToast("✅ Meter analyzed successfully!", "success");
      }, 2200);
    });
  }

  const exportBtn = $("exportBtn");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      exportDataAsCSV();
    });
  }

  // Sidebar toggle
  const toggle = $("sidebarToggle");
  const sidebarEl = $q(".sidebar");
  const overlay = $("sidebarOverlay");
  if (toggle && sidebarEl) {
    toggle.addEventListener("click", () => {
      sidebarEl.classList.toggle("mobile-open");
      overlay.classList.toggle("show");
    });
    overlay.addEventListener("click", () => {
      sidebarEl.classList.remove("mobile-open");
      overlay.classList.remove("show");
    });
  }
}

function initLiveTime() {
  const el = $("liveTime");
  if (!el) return;
  const update = () => {
    el.textContent = new Date().toLocaleTimeString("en-NG", { hour12: false });
  };
  update();
  setInterval(update, 1000);
}

function initNotification() {
  const notif = $("notification");
  const closeBtn = $("notifClose");
  const triggerBtn = $("notifTrigger");

  if (closeBtn && notif) {
    closeBtn.addEventListener("click", () => {
      notif.classList.add("hide");
      setTimeout(() => {
        notif.style.display = "none";
      }, 400);
    });
  }
  if (triggerBtn && notif) {
    triggerBtn.addEventListener("click", () => {
      notif.style.display = "flex";
      notif.classList.remove("hide");
    });
  }
  // Auto show after 3s
  setTimeout(() => {
    if (notif && notif.style.display !== "none") {
      notif.style.display = "flex";
    }
  }, 3000);
}

function showToast(msg, type = "success") {
  const existing = $q(".toast-msg");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.style.cssText = `
    position:fixed;bottom:24px;right:24px;z-index:3000;
    background:${type === "success" ? "rgba(46,213,115,0.15)" : "rgba(255,71,87,0.15)"};
    border:1px solid ${type === "success" ? "var(--success)" : "var(--danger)"};
    color:${type === "success" ? "var(--success)" : "var(--danger)"};
    padding:12px 20px;border-radius:10px;font-size:0.9rem;font-weight:600;
    animation:slide-in-right 0.4s ease;
    backdrop-filter:blur(8px);
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// ============= USAGE ESTIMATOR =============
const ICONS_MAP = {
  "Air Conditioner": "❄️",
  Refrigerator: "🧊",
  Television: "📺",
  Fan: "💨",
  "Electric Iron": "🔧",
  Microwave: "🎛️",
  "Water Heater": "🔥",
  "Washing Machine": "🌀",
  Laptop: "💻",
  "Light Bulb": "💡",
  "Phone Charger": "📱",
  Freezer: "🧊",
};

function getApplianceIcon(name) {
  for (const [key, icon] of Object.entries(ICONS_MAP)) {
    if (name.toLowerCase().includes(key.toLowerCase())) return icon;
  }
  return "🔌";
}

function initUsagePage() {
  const addBtn = $("addApplianceBtn");
  if (!addBtn) return;

  const select = $("applianceSelect");
  const customInputs = $("customInputs");

  if (select) {
    select.addEventListener("change", () => {
      if (customInputs) {
        customInputs.style.display =
          select.value === "custom|0" ? "block" : "none";
      }
    });
  }

  addBtn.addEventListener("click", addAppliance);
  $("loadDemoBtn")?.addEventListener("click", loadDemoAppliances);
  $("clearAllBtn")?.addEventListener("click", clearAllAppliances);

  renderUsageList();
}

function addAppliance() {
  const select = $("applianceSelect");
  const qty = parseInt($("applianceQty")?.value) || 1;
  const hours = parseFloat($("applianceHours")?.value) || 4;
  const tariff = parseFloat($("tariffRate")?.value) || 75;
  AppState.tariff = tariff;

  let name, watts;

  if (select && select.value && select.value !== "custom|0") {
    const [n, w] = select.value.split("|");
    name = n;
    watts = parseInt(w);
  } else {
    name = $("customName")?.value.trim() || "Custom Appliance";
    watts = parseInt($("customWatts")?.value) || 100;
  }

  if (!name || !watts) {
    showToast("⚠️ Please fill in all fields.", "error");
    return;
  }

  AppState.appliances.push({
    name,
    watts,
    qty,
    hours,
    icon: getApplianceIcon(name),
  });
  renderUsageList();
  updateUsageTotals();

  if (select) select.value = "";
  if ($("customInputs")) $("customInputs").style.display = "none";
}

function removeAppliance(idx) {
  AppState.appliances.splice(idx, 1);
  renderUsageList();
  updateUsageTotals();
}

function renderUsageList() {
  const list = $("applianceList");
  const countEl = $("itemCount");
  if (!list) return;

  if (countEl)
    countEl.textContent = `${AppState.appliances.length} item${AppState.appliances.length !== 1 ? "s" : ""}`;

  if (!AppState.appliances.length) {
    list.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔌</div>
        <p>No appliances added yet.<br>Add your first appliance to get started!</p>
      </div>`;
    return;
  }

  list.innerHTML = AppState.appliances
    .map((app, i) => {
      const daily = calcKwh(app.watts, app.hours, app.qty);
      return `
      <div class="appliance-item">
        <span class="appliance-item-icon">${app.icon}</span>
        <div class="appliance-item-info">
          <div class="appliance-item-name">${app.name}</div>
          <div class="appliance-item-meta">${app.watts}W × ${app.hours}h × ${app.qty} unit${app.qty > 1 ? "s" : ""}</div>
        </div>
        <span class="appliance-item-kwh">${formatNum(daily)} kWh/day</span>
        <button class="remove-btn" onclick="removeAppliance(${i})" title="Remove">🗑️</button>
      </div>`;
    })
    .join("");
}

function updateUsageTotals() {
  const tariff = AppState.tariff;
  const dailyKwh = AppState.appliances.reduce(
    (s, a) => s + calcKwh(a.watts, a.hours, a.qty),
    0,
  );
  const weeklyKwh = dailyKwh * 7;
  const monthlyKwh = dailyKwh * 30;

  const dEl = $("dailyKwh");
  const wEl = $("weeklyKwh");
  const mEl = $("monthlyKwh");

  if (dEl) animateValue(dEl, 0, dailyKwh, 900, "", 2);
  if (wEl) animateValue(wEl, 0, weeklyKwh, 900, "", 2);
  if (mEl) animateValue(mEl, 0, monthlyKwh, 900, "", 2);

  setTimeout(() => {
    const dc = $("dailyCost");
    const wc = $("weeklyCost");
    const mc = $("monthlyCost");
    if (dc) dc.textContent = `≈ ${formatCurrency(dailyKwh * tariff)}`;
    if (wc) wc.textContent = `≈ ${formatCurrency(weeklyKwh * tariff)}`;
    if (mc) mc.textContent = `≈ ${formatCurrency(monthlyKwh * tariff)}`;
  }, 100);

  updateUsageChart();
  updateTips();
}

function updateUsageChart() {
  const chartCard = $("usageChartCard");
  if (!AppState.appliances.length) {
    if (chartCard) chartCard.style.display = "none";
    return;
  }
  if (chartCard) chartCard.style.display = "block";

  const ctx = $("usagePieChart");
  if (!ctx) return;
  if (AppState.usageChart) AppState.usageChart.destroy();

  AppState.usageChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: AppState.appliances.map((a) => a.name),
      datasets: [
        {
          data: AppState.appliances.map((a) =>
            calcKwh(a.watts, a.hours, a.qty),
          ),
          backgroundColor: [
            "#ff4757",
            "#00b4ff",
            "#2ed573",
            "#ffa502",
            "#a29bfe",
            "#fd79a8",
            "#00cec9",
            "#fdcb6e",
          ],
          borderColor: "rgba(20,28,46,0.8)",
          borderWidth: 2,
          hoverOffset: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            color: "#8899bb",
            font: { size: 10 },
            padding: 8,
            boxWidth: 10,
          },
        },
      },
      cutout: "60%",
    },
  });
}

function updateTips() {
  const tipsCard = $("tipsCard");
  const tipsList = $("tipsList");
  if (!AppState.appliances.length) {
    if (tipsCard) tipsCard.style.display = "none";
    return;
  }
  if (tipsCard) tipsCard.style.display = "block";
  if (!tipsList) return;

  const sorted = [...AppState.appliances].sort(
    (a, b) =>
      calcKwh(b.watts, b.hours, b.qty) - calcKwh(a.watts, a.hours, a.qty),
  );
  const top = sorted[0];
  const tipsData = [
    {
      e: "⚡",
      t: `Your <strong>${top.name}</strong> is the biggest consumer. Try reducing usage by 1–2 hours per day.`,
    },
    {
      e: "🌡️",
      t: "Set your AC to 24–26°C instead of 18°C — this alone can cut cooling costs by up to 30%.",
    },
    {
      e: "💡",
      t: "Replace all halogen or CFL bulbs with LED. LEDs use up to 80% less energy for the same brightness.",
    },
    {
      e: "🔌",
      t: "Unplug chargers, TVs, and other devices when not in use. Standby power can add up to 10% of your bill.",
    },
    {
      e: "⏰",
      t: "Use timers or smart plugs to run high-consumption appliances during off-peak hours.",
    },
  ];

  tipsList.innerHTML = tipsData
    .map(
      (t) =>
        `<div class="tip-item-usage"><span class="tip-emoji">${t.e}</span><div class="tip-text">${t.t}</div></div>`,
    )
    .join("");
}

function loadDemoAppliances() {
  AppState.appliances = [
    { name: "Air Conditioner", icon: "❄️", watts: 1500, hours: 8, qty: 1 },
    { name: "Refrigerator", icon: "🧊", watts: 150, hours: 24, qty: 1 },
    { name: "Television", icon: "📺", watts: 100, hours: 6, qty: 1 },
    { name: "LED Bulbs", icon: "💡", watts: 120, hours: 8, qty: 1 },
    { name: "Laptop", icon: "💻", watts: 65, hours: 6, qty: 1 },
  ];
  renderUsageList();
  updateUsageTotals();
}

function clearAllAppliances() {
  AppState.appliances = [];
  renderUsageList();
  updateUsageTotals();
  const chartCard = $("usageChartCard");
  const tipsCard = $("tipsCard");
  if (chartCard) chartCard.style.display = "none";
  if (tipsCard) tipsCard.style.display = "none";
}

// ============= SETTINGS PAGE =============
function initSettings() {
  const saveBtn = $("saveSettingsBtn");
  const resetBtn = $("resetSettingsBtn");
  if (!saveBtn) return;

  loadSettings();

  const tariffBand = $("tariffBand");
  const customRateGroup = $("customRateGroup");
  if (tariffBand) {
    tariffBand.value = String(AppState.tariff);
    tariffBand.addEventListener("change", () => {
      if (customRateGroup)
        customRateGroup.style.display =
          tariffBand.value === "custom" ? "block" : "none";
      if (tariffBand.value !== "custom") {
        AppState.tariff = parseInt(tariffBand.value);
        updateTariffPreview();
      }
    });
  }

  const customRate = $("customTariffRate");
  if (customRate) {
    customRate.addEventListener("input", () => {
      AppState.tariff = parseFloat(customRate.value) || 75;
      updateTariffPreview();
    });
  }

  const currencyEl = $("currencySelect");
  if (currencyEl) {
    currencyEl.value = AppState.currency;
    currencyEl.addEventListener("change", () => {
      AppState.currency = currencyEl.value;
      updateTariffPreview();
    });
  }

  updateTariffPreview();

  saveBtn.addEventListener("click", () => {
    if (tariffBand && tariffBand.value !== "custom") {
      AppState.tariff = parseInt(tariffBand.value);
    }
    saveSettingsToStorage();
    const status = $("saveStatus");
    if (status) {
      status.textContent = "✅ Settings saved successfully!";
      status.className = "save-status success";
      setTimeout(() => {
        status.className = "save-status";
      }, 3000);
    }
  });

  resetBtn.addEventListener("click", () => {
    AppState.tariff = 75;
    AppState.currency = "₦";
    AppState.darkMode = true;
    applyTheme();
    if (darkToggle) darkToggle.checked = true;
    if (tariffBand) tariffBand.value = "75";
    if (currencyEl) currencyEl.value = "₦";
    saveSettingsToStorage();
    updateTariffPreview();
    const status = $("saveStatus");
    if (status) {
      status.textContent = "🔄 Settings reset to defaults.";
      status.className = "save-status success";
      setTimeout(() => {
        status.className = "save-status";
      }, 3000);
    }
  });
}

function updateTariffPreview() {
  const rate = AppState.tariff;
  const cur = AppState.currency;
  const previewRate = $("previewRate");
  const previewKwh = $("previewKwh");
  const previewAC = $("previewAC");
  if (previewRate) previewRate.textContent = `${cur}${formatNum(rate, 2)}`;
  if (previewKwh) previewKwh.textContent = `${cur}${formatNum(rate, 2)}`;
  if (previewAC)
    previewAC.textContent = `${cur}${(1.5 * 8 * 30 * rate).toLocaleString()}`;
}

// ============= CSV EXPORT =============
function exportDataAsCSV() {
  const applianceData = AppState.appliances || [];
  const headers = [
    "Appliance",
    "Watts",
    "Hours/Day",
    "Daily kWh",
    "Monthly Cost (₦)",
  ];

  const rows = applianceData.map((a) => {
    const daily = ((a.watts * a.hours) / 1000).toFixed(2);
    const monthly = (daily * 30 * AppState.tariff).toFixed(2);
    return [a.name, a.watts, a.hours.toFixed(2), daily, monthly];
  });

  // Add summary
  const totalDaily = AppState.appliances.reduce(
    (sum, a) => sum + (a.watts * a.hours) / 1000,
    0,
  );
  const totalMonthly = (totalDaily * 30 * AppState.tariff).toFixed(2);

  rows.push([]);
  rows.push(["SUMMARY STATISTICS", "", "", "", ""]);
  rows.push(["Total Daily Usage (kWh)", "", "", totalDaily.toFixed(2), ""]);
  rows.push(["Total Monthly Cost (₦)", "", "", "", totalMonthly]);
  rows.push(["Tariff Rate (₦/kWh)", AppState.tariff, "", "", ""]);
  rows.push(["Export Date", new Date().toLocaleString(), "", "", ""]);

  // Convert to CSV
  const csv = [
    headers.join(","),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
  ].join("\n");

  // Download
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute(
    "download",
    `SmartMeterNG-Usage-${new Date().toISOString().split("T")[0]}.csv`,
  );
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showNotification("✅ Data exported as CSV successfully!", "success");
}

// ============= INIT =============
document.addEventListener("DOMContentLoaded", () => {
  loadSettings();
  initNavbar();
  initParticles();
  initCounters();
  initSignup();
  initLogin();
  initDashboard();
  initUsagePage();
  initSettings();

  // Scroll animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.opacity = "1";
          e.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.1 },
  );

  $qa(
    ".feature-card, .step, .impact-card, .service-card, .tariff-card",
  ).forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    observer.observe(el);
  });

  // Register Service Worker for PWA
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("service-worker.js")
      .then((reg) => {
        console.log("[App] Service Worker registered:", reg);
      })
      .catch((err) => {
        console.log("[App] Service Worker registration failed:", err);
      });
  }
});
