/*
  Interactive browser simulation of the gym management system:
  https://github.com/angelrodlIT-gif/gym-management-system-biometric

  The real app is a Windows desktop app (WPF / WinForms on .NET Framework 4.8,
  SQL Server, DigitalPersona U.are.U 4500). This file reproduces its screens and
  business rules in memory, with sample data:
    - calcularVigencia  ← Gym_System.Core/VigenciaCalculador.cs
    - registrarPago     ← Miembros_Conexion.cs (transaction with UPDLOCK, ROWLOCK)
    - estadoDe          ← Miembros_Conexion.ActualizarEstadosMasivo
    - Membership delete ← Membresias_conexion.cs (members go back to "Sin Membresía")
  Nothing is sent anywhere; reloading the page resets the data.
*/
(function () {
  "use strict";

  var params = new URLSearchParams(location.search);
  var lang = params.get("lang") === "es" ? "es" : "en";
  var REPO = "https://github.com/angelrodlIT-gif/gym-management-system-biometric";
  var embed = params.has("embed");
  document.documentElement.lang = lang;
  if (embed) document.documentElement.classList.add("embed");

  /* When embedded, the page has no scrollbar of its own: it reports its height to the parent,
     and dialogs/toasts are placed next to where the user clicked instead of the iframe's center. */
  var anchorY = 120;
  function reportHeight() {
    if (!embed || window.parent === window) return;
    var sim = document.getElementById("sim");
    if (sim) window.parent.postMessage({ type: "sim-height", height: sim.getBoundingClientRect().height }, location.origin);
  }
  function placeNearAnchor(el) {
    if (!embed) return;
    var h = el.offsetHeight || 300;
    var top = Math.max(12, Math.min(anchorY - 80, window.innerHeight - h - 12));
    el.style.top = top + "px";
    el.style.bottom = "auto";
  }

  var T = {
    en: {
      banner: "Interactive simulation",
      bannerText: "The real app is a Windows desktop app (WPF, .NET Framework 4.8, SQL Server, DigitalPersona reader). This browser version reproduces its screens and rules with sample data.",
      repo: "Source code",
      reset: "Reset data",
      brand: "Gym System",
      brandSub: "Demo · sample data",
      nav: { home: "Home", members: "Members", payments: "Payments", plans: "Memberships", visits: "Visits", access: "Access control" },
      totalAll: "Total payments", today: "Payments today", week: "Payments this week", month: "Payments this month",
      recent: "Recent payments", chart: "Income over the last 7 days", visitLabel: "Visit",
      addMember: "Add member", refresh: "Update statuses", search: "Search name…", filterBy: "Filter by",
      all: "All", st: { active: "Active", inactive: "Inactive", none: "No membership" },
      cols: { id: "Id", member: "Member", status: "Status", plan: "Membership", start: "Start date", end: "End date", opts: "Options", name: "Name", duration: "Duration", price: "Price", date: "Date", users: "Members", expected: "Total paid" },
      pay: "Pay", del: "Delete", noRows: "No records.",
      statusesUpdated: function (n) { return "Statuses updated (" + n + " members checked)."; },
      // add member dialog
      dlgMember: "Register member", step1: "Personal details", step2: "Biometric data",
      fullName: "Full name", phone: "Phone", address: "Address", age: "Age",
      next: "Continue", back: "Back", save: "Save member", cancel: "Cancel",
      enrollHint: "Place the finger on the reader. The template is created from 4 samples.",
      placeFinger: "Place finger", sampleOf: function (n) { return "Sample " + n + " of 4"; },
      templateReady: "Template created. Ready to save.",
      memberAdded: function (n) { return "<b>" + n + "</b> registered with status “No membership”. Charge a membership to activate."; },
      required: "Fill in the name to continue.",
      // pay dialog
      dlgPay: "Register payment", plan: "Membership", payDate: "Payment date", registerPay: "Register payment",
      preview: "New validity", keep: function (d) { return "Renewal keeps <b>" + d + " remaining days</b>: the term is added after the current end date."; },
      fresh: "No remaining days: the term starts on the payment date.",
      paid: function (n, d) { return "Payment saved. <b>" + n + "</b> is active until <b>" + d + "</b>."; },
      // plans
      newPlan: "New membership", planName: "Name", days: "Days", months: "Months", addPlan: "Add membership",
      planDeleted: function (n) { return "Membership deleted. " + n + " member(s) went back to “No membership”."; },
      // visits
      newVisit: "Register visit", visitName: "Name", registerVisit: "Register payment",
      // payments view
      byPlan: "Payments by membership", byDate: "Payments filtered by date", from: "From", to: "To", totalPaid: "Total paid", visitsTotal: "Visit payments", visitsCount: "Total visits",
      // access
      scanTitle: "Scan your fingerprint", simulateAs: "Simulate the finger of", unknown: "Unregistered finger", scan: "Scan",
      scanning: "Identifying (1:N)…", granted: "Access granted", denied: "Access denied", noMatch: "Fingerprint not recognized",
      vigencia: "Valid until", cacheNote: function (n) { return "Compared against " + n + " templates held in an in-memory cache, without a SQL Server query per scan (as in BiometricCache.cs)."; },
      expired: "Membership expired", noPlan: "No active membership",
      log: "Under the hood · SQL Server transaction of the last operation",
      logEmpty: "-- Register a payment to see the transaction the real app runs.",
      pickMember: "Choose a member"
    },
    es: {
      banner: "Simulación interactiva",
      bannerText: "La app real es de escritorio para Windows (WPF, .NET Framework 4.8, SQL Server, lector DigitalPersona). Esta versión web reproduce sus pantallas y reglas con datos de ejemplo.",
      repo: "Código fuente",
      reset: "Reiniciar datos",
      brand: "Sistema de Gimnasio",
      brandSub: "Demo · datos de ejemplo",
      nav: { home: "Inicio", members: "Miembros", payments: "Pagos", plans: "Membresías", visits: "Visitas", access: "Sistema de acceso" },
      totalAll: "Total pagos", today: "Pagos hoy", week: "Pagos semana", month: "Pagos mes",
      recent: "Pagos recientes", chart: "Ingresos en los últimos días", visitLabel: "Visita",
      addMember: "Agregar miembro", refresh: "Actualizar estados", search: "Buscar nombre…", filterBy: "Filtrar por",
      all: "Todos", st: { active: "Activo", inactive: "Inactivo", none: "Sin membresía" },
      cols: { id: "Id", member: "Miembro", status: "Estado", plan: "Membresía", start: "Fecha inicio", end: "Fecha fin", opts: "Opciones", name: "Nombre", duration: "Duración", price: "Precio", date: "Fecha", users: "Usuarios", expected: "Total pagado" },
      pay: "Pagar", del: "Eliminar", noRows: "Sin registros.",
      statusesUpdated: function (n) { return "Estados actualizados (" + n + " miembros revisados)."; },
      dlgMember: "Registrar miembro", step1: "Datos personales", step2: "Datos biométricos",
      fullName: "Nombre completo", phone: "Teléfono", address: "Dirección", age: "Edad",
      next: "Continuar", back: "Regresar", save: "Guardar miembro", cancel: "Cancelar",
      enrollHint: "Coloque el dedo sobre el lector. La plantilla se crea con 4 muestras.",
      placeFinger: "Colocar dedo", sampleOf: function (n) { return "Muestra " + n + " de 4"; },
      templateReady: "Plantilla creada. Lista para guardar.",
      memberAdded: function (n) { return "<b>" + n + "</b> registrado con estado “Sin membresía”. Cobra una membresía para activarlo."; },
      required: "Escribe el nombre para continuar.",
      dlgPay: "Registrar pago", plan: "Membresía", payDate: "Fecha de pago", registerPay: "Registrar pago",
      preview: "Nueva vigencia", keep: function (d) { return "La renovación conserva <b>" + d + " días restantes</b>: la duración se suma después de la fecha fin actual."; },
      fresh: "Sin días restantes: la vigencia inicia en la fecha de pago.",
      paid: function (n, d) { return "Pago registrado. <b>" + n + "</b> está activo hasta el <b>" + d + "</b>."; },
      newPlan: "Introducir nueva membresía", planName: "Nombre", days: "Días", months: "Meses", addPlan: "Agregar membresía",
      planDeleted: function (n) { return "Membresía eliminada. " + n + " miembro(s) quedaron “Sin membresía”."; },
      newVisit: "Registrar visita", visitName: "Nombre", registerVisit: "Registrar pago",
      byPlan: "Pagos realizados por membresía", byDate: "Pagos filtrados por fecha", from: "Fecha de inicio", to: "Fecha de fin", totalPaid: "Total pagado", visitsTotal: "Pagos de visitas", visitsCount: "Total de visitas",
      scanTitle: "Escanee su huella digital", simulateAs: "Simular el dedo de", unknown: "Huella no registrada", scan: "Escanear",
      scanning: "Identificando (1:N)…", granted: "Acceso permitido", denied: "Acceso denegado", noMatch: "Huella no reconocida",
      vigencia: "Vigencia", cacheNote: function (n) { return "Comparada contra " + n + " plantillas en caché en memoria, sin consultar SQL Server en cada escaneo (como en BiometricCache.cs)."; },
      expired: "Membresía vencida", noPlan: "Sin membresía activa",
      log: "Por dentro · transacción de SQL Server de la última operación",
      logEmpty: "-- Registra un pago para ver la transacción que ejecuta la app real.",
      pickMember: "Elige un miembro"
    }
  }[lang];

  /* ---------- helpers ---------- */

  function esc(v) {
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function day(d) { var x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  /* .NET DateTime.AddMonths clamps to the last day of the target month (Jan 31 + 1 → Feb 28). */
  function addMonths(d, n) {
    var x = new Date(d);
    var dayOfMonth = x.getDate();
    x.setDate(1);
    x.setMonth(x.getMonth() + n);
    var last = new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate();
    x.setDate(Math.min(dayOfMonth, last));
    return x;
  }
  function fmt(d) {
    if (!d) return "—";
    var x = new Date(d);
    return String(x.getDate()).padStart(2, "0") + "/" + String(x.getMonth() + 1).padStart(2, "0") + "/" + x.getFullYear();
  }
  function iso(d) {
    var x = new Date(d);
    return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
  }
  function fromIso(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function money(n) { return "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function daysBetween(a, b) { return Math.round((day(b) - day(a)) / 86400000); }

  var TODAY = day(new Date());

  /* ---------- business rules (ported from the C# code) ---------- */

  // VigenciaCalculador.CalcularVigencia
  function calcularVigencia(inicioActual, finActual, fechaPago, duracion, unidad) {
    var tieneVigenciaRestante = !!finActual && finActual > fechaPago;
    var inicio, fin;
    if (tieneVigenciaRestante) {
      inicio = (inicioActual && inicioActual <= fechaPago) ? inicioActual : (inicioActual || fechaPago);
      fin = unidad === "months" ? addMonths(finActual, duracion) : addDays(finActual, duracion);
    } else {
      inicio = fechaPago;
      fin = unidad === "months" ? addMonths(inicio, duracion) : addDays(inicio, duracion);
    }
    return { inicio: inicio, fin: fin, conservados: tieneVigenciaRestante ? daysBetween(fechaPago, finActual) : 0 };
  }

  // ActualizarEstadosMasivo: Activo if FechaInicio <= hoy <= FechaFin, otherwise Inactivo
  function estadoDe(m) {
    if (!m.inicio || !m.fin) return "none";
    return (m.inicio <= TODAY && m.fin >= TODAY) ? "active" : "inactive";
  }

  /* ---------- sample data ---------- */

  var db, logLines = [];

  function seed() {
    var es = lang === "es";
    db = {
      seq: { member: 7, plan: 5, payment: 1, visit: 1 },
      plans: [
        { id: 1, name: es ? "Mensual" : "Monthly", dur: 1, unit: "months", price: 400 },
        { id: 2, name: es ? "Quincenal" : "Two weeks", dur: 15, unit: "days", price: 250 },
        { id: 3, name: es ? "Trimestral" : "Quarterly", dur: 3, unit: "months", price: 1050 },
        { id: 4, name: es ? "Semanal" : "Weekly", dur: 7, unit: "days", price: 150 }
      ],
      members: [
        { id: 1, name: "Ana López", plan: 1, inicio: addDays(TODAY, -18), fin: addDays(TODAY, 12) },
        { id: 2, name: "Carlos Méndez", plan: 3, inicio: addDays(TODAY, -40), fin: addDays(TODAY, 51) },
        { id: 3, name: "María Pérez", plan: 2, inicio: addDays(TODAY, -12), fin: addDays(TODAY, 3) },
        { id: 4, name: "Jorge Castillo", plan: 1, inicio: addDays(TODAY, -35), fin: addDays(TODAY, -5) },
        { id: 5, name: "Lucía Herrera", plan: 4, inicio: addDays(TODAY, -2), fin: addDays(TODAY, 5) },
        { id: 6, name: "Diego Ramírez", plan: null, inicio: null, fin: null }
      ],
      payments: [],
      visits: []
    };
    db.members.forEach(function (m) { m.phone = ""; m.address = ""; m.age = ""; m.enrolled = true; });
    // payment history matching the members' current terms, plus some older income for the charts
    [[1, 1, -18], [3, 2, -12], [4, 1, -35], [5, 4, -2], [2, 3, -40], [1, 1, -48], [3, 4, -6], [2, 1, -1], [5, 2, -4], [4, 4, -3]]
      .forEach(function (p) {
        var plan = db.plans[p[1] - 1];
        db.payments.push({ id: db.seq.payment++, member: p[0], plan: plan.id, date: addDays(TODAY, p[2]), amount: plan.price });
      });
    [["Roberto Silva", 0], ["Paola Gómez", -1], ["Andrés Ruiz", -3], ["Sofía Torres", -5]].forEach(function (v) {
      db.visits.push({ id: db.seq.visit++, name: v[0], date: addDays(TODAY, v[1]), price: 50 });
    });
    logLines = [];
  }

  function planById(id) { return db.plans.filter(function (p) { return p.id === id; })[0] || null; }
  function memberById(id) { return db.members.filter(function (m) { return m.id === id; })[0] || null; }
  function unitLabel(p) { return p.dur + " " + (p.unit === "months" ? T.months : T.days).toLowerCase(); }

  /* ---------- icons ---------- */

  var I = {
    dumbbell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 7v10M18 7v10M3 9.5v5M21 9.5v5M6 12h12"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.3-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.8c1.6.8 2.6 2.5 3 5.2"/></svg>',
    cash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.2 4-6.5 8-6.5s7 2.3 8 6.5"/></svg>',
    finger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 11v4.5c0 2-.6 3.8-1.6 5.3"/><path d="M8.6 8.4A4 4 0 0 1 16 10.5v2.3c0 2.5-.5 4.8-1.5 6.8"/><path d="M5.5 15.5c.4-1.2.5-2.5.5-3.8a6 6 0 0 1 9.2-5.1"/><path d="M18 9.2c.3.8.4 1.6.4 2.5v1.2c0 1.6-.2 3.1-.6 4.6"/><path d="M4.3 9A8.5 8.5 0 0 1 17.7 5"/><path d="M9 14.8c0 2.4-.6 4.6-1.8 6.4"/></svg>'
  };

  /* ---------- shell ---------- */

  var view = "home";
  var root = document.getElementById("sim");
  var VIEWS = [["home", I.home], ["members", I.users], ["payments", I.cash], ["plans", I.card], ["visits", I.user]];

  function shell() {
    root.innerHTML =
      '<div class="banner" role="note"><strong>' + esc(T.banner) + "</strong><span>" + esc(T.bannerText) + '</span><span class="spacer"></span>' +
      '<a href="' + REPO + '" target="_blank" rel="noopener noreferrer">' + esc(T.repo) + ' ↗</a><button type="button" data-reset>' + esc(T.reset) + "</button></div>" +
      '<div class="window">' +
        '<aside class="side"><div class="brand"><div class="logo">' + I.dumbbell + "</div><b>" + esc(T.brand) + "</b><small>" + esc(T.brandSub) + "</small></div><hr>" +
          '<ul class="menu">' +
            VIEWS.map(function (v) { return '<li><button type="button" data-view="' + v[0] + '">' + v[1] + "<span>" + esc(T.nav[v[0]]) + "</span></button></li>"; }).join("") +
            '<li><button type="button" class="access" data-view="access">' + I.finger + "<span>" + esc(T.nav.access) + "</span></button></li>" +
          "</ul></aside>" +
        '<main class="main" id="main" tabindex="-1"></main>' +
      "</div>" +
      '<details class="log"><summary>' + esc(T.log) + '</summary><pre id="log"></pre></details>' +
      '<div class="toast" id="toast" role="status" aria-live="polite"></div>' +
      '<dialog id="dlg"></dialog>';
  }

  function go(next) {
    view = next;
    root.querySelectorAll("[data-view]").forEach(function (b) {
      if (b.getAttribute("data-view") === view) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    renderView();
  }

  function renderView(flashId) {
    var main = document.getElementById("main");
    main.innerHTML = ({ home: vHome, members: vMembers, payments: vPayments, plans: vPlans, visits: vVisits, access: vAccess })[view]();
    if (flashId) {
      var row = main.querySelector('[data-row="' + flashId + '"]');
      if (row) row.classList.add("flash");
    }
    renderLog();
  }

  var toastTimer;
  function toast(html) {
    var el = document.getElementById("toast");
    el.innerHTML = html;
    placeNearAnchor(el);
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 4200);
  }

  function renderLog() {
    var el = document.getElementById("log");
    if (!el) return;
    el.innerHTML = logLines.length ? logLines.join("\n") : '<span class="cm">' + esc(T.logEmpty) + "</span>";
  }

  /* ---------- views ---------- */

  function income(from, to) {
    var sum = 0;
    db.payments.forEach(function (p) { if (p.date >= from && p.date <= to) sum += p.amount; });
    db.visits.forEach(function (v) { if (v.date >= from && v.date <= to) sum += v.price; });
    return sum;
  }

  function vHome() {
    var weekStart = addDays(TODAY, -((TODAY.getDay() + 6) % 7)); // Monday
    var monthStart = new Date(TODAY.getFullYear(), TODAY.getMonth(), 1);
    var all = income(new Date(0), addDays(TODAY, 3650));
    var bars = [];
    for (var i = 6; i >= 0; i--) {
      var d = addDays(TODAY, -i);
      bars.push({ d: d, v: income(d, d) });
    }
    var max = Math.max.apply(null, bars.map(function (b) { return b.v; }).concat([1]));
    var recent = db.payments.map(function (p) {
      var m = memberById(p.member), pl = planById(p.plan);
      return { date: p.date, label: (m ? m.name : "—") + " • " + (pl ? pl.name : "—"), amount: p.amount, id: p.id };
    }).concat(db.visits.map(function (v) {
      return { date: v.date, label: v.name + " • " + T.visitLabel, amount: v.price, id: -v.id };
    })).sort(function (a, b) { return b.date - a.date || b.id - a.id; }).slice(0, 8);
    var wd = lang === "es" ? ["D", "L", "M", "M", "J", "V", "S"] : ["S", "M", "T", "W", "T", "F", "S"];

    return '<div class="head"><h1>' + esc(T.nav.home) + "</h1></div>" +
      '<div class="cards">' +
        card(T.totalAll, all) + card(T.today, income(TODAY, TODAY)) + card(T.week, income(weekStart, TODAY)) + card(T.month, income(monthStart, TODAY)) +
      "</div>" +
      '<div class="grid2">' +
        '<section class="panel"><h2>' + esc(T.chart) + '</h2><div class="chart">' +
          bars.map(function (b) {
            return '<div class="bar"><em>' + (b.v ? "$" + b.v : "") + '</em><i style="height:' + Math.round((b.v / max) * 82) + '%"></i><small>' + wd[b.d.getDay()] + " " + b.d.getDate() + "</small></div>";
          }).join("") +
        "</div></section>" +
        '<section class="panel"><h2>' + esc(T.recent) + '</h2><ul class="recent">' +
          recent.map(function (r) { return "<li><div>" + esc(r.label) + "<br><span>" + fmt(r.date) + "</span></div><b>" + money(r.amount) + "</b></li>"; }).join("") +
        "</ul></section>" +
      "</div>";
    function card(label, value) { return '<div class="card"><small>' + esc(label) + "</small><b>" + money(value) + "</b></div>"; }
  }

  var memberFilter = { q: "", st: "all" };

  function vMembers() {
    var rows = db.members.filter(function (m) {
      var st = estadoDe(m);
      return (memberFilter.st === "all" || memberFilter.st === st) &&
        (!memberFilter.q || m.name.toLowerCase().indexOf(memberFilter.q.toLowerCase()) !== -1);
    });
    return '<div class="head"><h1>' + esc(T.nav.members) + '</h1><span class="grow"></span>' +
        '<button class="btn" type="button" data-act="add-member">+ ' + esc(T.addMember) + "</button></div>" +
      '<div class="toolbar">' +
        '<label>' + esc(T.search.replace("…", "")) + '<input type="search" data-filter="q" placeholder="' + esc(T.search) + '" value="' + esc(memberFilter.q) + '"></label>' +
        '<label>' + esc(T.filterBy) + '<select data-filter="st">' +
          ["all", "active", "inactive", "none"].map(function (k) {
            return '<option value="' + k + '"' + (memberFilter.st === k ? " selected" : "") + ">" + esc(k === "all" ? T.all : T.st[k]) + "</option>";
          }).join("") +
        "</select></label>" +
        '<button class="btn ghost" type="button" data-act="refresh">↻ ' + esc(T.refresh) + "</button>" +
      "</div>" +
      '<div class="members-table">' + table([T.cols.id, T.cols.member, T.cols.status, T.cols.plan, T.cols.start, T.cols.end, T.cols.opts], rows.map(function (m) {
        var st = estadoDe(m), pl = planById(m.plan);
        return '<tr data-row="m' + m.id + '"><td>' + m.id + "</td><td>" + esc(m.name) + '</td><td><span class="pill ' + st + '">' + esc(T.st[st]) + "</span></td>" +
          "<td>" + esc(pl ? pl.name : "—") + "</td><td>" + fmt(m.inicio) + "</td><td>" + fmt(m.fin) + "</td>" +
          '<td class="opts"><button class="btn sm" type="button" data-act="pay" data-id="' + m.id + '">' + esc(T.pay) + "</button>" +
          '<button class="btn sm danger" type="button" data-act="del-member" data-id="' + m.id + '">' + esc(T.del) + "</button></td></tr>";
      })) + "</div>";
  }

  function vPayments() {
    var from = paymentsRange.from, to = paymentsRange.to;
    var paidInRange = 0;
    db.payments.forEach(function (p) { if (p.date >= from && p.date <= to) paidInRange += p.amount; });
    var visitsSum = db.visits.reduce(function (a, v) { return a + v.price; }, 0);
    return '<div class="head"><h1>' + esc(T.nav.payments) + "</h1></div>" +
      '<div class="grid2">' +
        '<section class="panel"><h2>' + esc(T.byPlan) + "</h2>" +
          table([T.cols.plan, T.cols.users, T.cols.expected], db.plans.map(function (pl) {
            var users = db.members.filter(function (m) { return m.plan === pl.id; }).length;
            var total = db.payments.filter(function (p) { return p.plan === pl.id; }).reduce(function (a, p) { return a + p.amount; }, 0);
            return "<tr><td>" + esc(pl.name) + "</td><td>" + users + "</td><td>" + money(total) + "</td></tr>";
          })) +
        "</section>" +
        '<section class="panel"><h2>' + esc(T.byDate) + "</h2>" +
          '<div class="form-row"><label>' + esc(T.from) + '<input type="date" data-range="from" value="' + iso(from) + '"></label>' +
          "<label>" + esc(T.to) + '<input type="date" data-range="to" value="' + iso(to) + '"></label></div>' +
          '<div class="cards" style="grid-template-columns:1fr 1fr;margin:0.9rem 0 0">' +
            '<div class="card"><small>' + esc(T.totalPaid) + "</small><b>" + money(paidInRange) + "</b></div>" +
            '<div class="card"><small>' + esc(T.visitsTotal) + "</small><b>" + money(visitsSum) + "</b></div>" +
          "</div>" +
          '<p class="hint" style="margin-top:0.6rem">' + esc(T.visitsCount) + ": " + db.visits.length + "</p>" +
        "</section>" +
      "</div>";
  }
  var paymentsRange = { from: addDays(TODAY, -30), to: TODAY };

  function vPlans() {
    return '<div class="head"><h1>' + esc(T.nav.plans) + "</h1></div>" +
      '<section class="panel" style="margin-bottom:1rem"><h2>' + esc(T.newPlan) + "</h2>" +
        '<form class="form-row" data-form="plan">' +
          "<label>" + esc(T.planName) + '<input name="name" required maxlength="40"></label>' +
          "<label>" + esc(T.cols.duration) + '<input name="dur" type="number" min="1" max="365" value="1" required></label>' +
          "<label>&nbsp;<select name=\"unit\"><option value=\"days\">" + esc(T.days) + '</option><option value="months" selected>' + esc(T.months) + "</option></select></label>" +
          "<label>" + esc(T.cols.price) + '<input name="price" type="number" min="0" step="0.01" value="300" required></label>' +
          '<button class="btn" type="submit">+ ' + esc(T.addPlan) + "</button>" +
        "</form></section>" +
      table([T.cols.id, T.cols.plan, T.cols.duration, T.cols.price, T.cols.opts], db.plans.map(function (p) {
        return '<tr data-row="p' + p.id + '"><td>' + p.id + "</td><td>" + esc(p.name) + "</td><td>" + esc(unitLabel(p)) + "</td><td>" + money(p.price) + "</td>" +
          '<td class="opts"><button class="btn sm danger" type="button" data-act="del-plan" data-id="' + p.id + '">' + esc(T.del) + "</button></td></tr>";
      }));
  }

  function vVisits() {
    var rows = db.visits.slice().sort(function (a, b) { return b.date - a.date || b.id - a.id; });
    return '<div class="head"><h1>' + esc(T.nav.visits) + "</h1></div>" +
      '<section class="panel" style="margin-bottom:1rem"><h2>' + esc(T.newVisit) + "</h2>" +
        '<form class="form-row" data-form="visit">' +
          "<label>" + esc(T.visitName) + '<input name="name" required maxlength="60"></label>' +
          "<label>" + esc(T.cols.price) + '<input name="price" type="number" min="0" step="0.01" value="50" required></label>' +
          "<label>" + esc(T.payDate) + '<input name="date" type="date" value="' + iso(TODAY) + '" required></label>' +
          '<button class="btn" type="submit">' + esc(T.registerVisit) + "</button>" +
        "</form></section>" +
      table([T.cols.id, T.cols.name, T.cols.date, T.cols.price, T.cols.opts], rows.map(function (v) {
        return '<tr data-row="v' + v.id + '"><td>' + v.id + "</td><td>" + esc(v.name) + "</td><td>" + fmt(v.date) + "</td><td>" + money(v.price) + "</td>" +
          '<td class="opts"><button class="btn sm danger" type="button" data-act="del-visit" data-id="' + v.id + '">' + esc(T.del) + "</button></td></tr>";
      }));
  }

  var accessState = { who: "", result: null };

  function vAccess() {
    var enrolled = db.members.filter(function (m) { return m.enrolled; });
    var r = accessState.result;
    var resultHtml = "";
    if (r === "scanning") {
      resultHtml = '<div class="result"><h3>' + esc(T.scanning) + "</h3></div>";
    } else if (r && r.none) {
      resultHtml = '<div class="result bad"><h3>' + esc(T.noMatch) + '</h3><p class="note">' + esc(T.cacheNote(enrolled.length)) + "</p></div>";
    } else if (r) {
      var m = memberById(r.id), st = m ? estadoDe(m) : "none", pl = m ? planById(m.plan) : null;
      var ok = st === "active";
      resultHtml = '<div class="result ' + (ok ? "ok" : "bad") + '"><h3>' + esc(ok ? T.granted : T.denied) + "</h3>" +
        "<p><b>" + esc(T.cols.name) + ":</b> " + esc(m ? m.name : "—") + "</p>" +
        "<p><b>" + esc(T.plan) + ":</b> " + esc(pl ? pl.name : "—") + "</p>" +
        "<p><b>" + esc(T.vigencia) + ":</b> " + fmt(m && m.fin) + "</p>" +
        "<p><b>" + esc(T.cols.status) + ":</b> " + esc(ok ? T.st.active : (st === "inactive" ? T.expired : T.noPlan)) + "</p>" +
        '<p class="note">' + esc(T.cacheNote(enrolled.length)) + "</p></div>";
    }
    return '<div class="head"><h1>' + esc(T.nav.access) + "</h1></div>" +
      '<div class="access-box">' +
        '<div class="scanner' + (r === "scanning" ? " scanning" : r && r !== "scanning" ? (r.none || estadoDe(memberById(r.id) || {}) !== "active" ? " bad" : " ok") : "") + '">' + I.finger + "</div>" +
        "<div>" +
          '<h2 style="margin:0 0 0.8rem;font-size:18px">' + esc(T.scanTitle) + "</h2>" +
          '<div class="toolbar"><label>' + esc(T.simulateAs) + '<select data-access="who">' +
            '<option value="">' + esc(T.pickMember) + "</option>" +
            enrolled.map(function (m) { return '<option value="' + m.id + '"' + (String(m.id) === accessState.who ? " selected" : "") + ">" + esc(m.name) + "</option>"; }).join("") +
            '<option value="x"' + (accessState.who === "x" ? " selected" : "") + ">" + esc(T.unknown) + "</option>" +
          "</select></label>" +
          '<button class="btn" type="button" data-act="scan"' + (accessState.who && r !== "scanning" ? "" : " disabled") + ">" + esc(T.scan) + "</button></div>" +
          resultHtml +
        "</div>" +
      "</div>";
  }

  function table(head, rows) {
    return '<div class="table-wrap"><table><thead><tr>' + head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      (rows.length ? rows.join("") : '<tr><td class="empty" colspan="' + head.length + '">' + esc(T.noRows) + "</td></tr>") + "</tbody></table></div>";
  }

  /* ---------- dialogs ---------- */

  function dlg() { return document.getElementById("dlg"); }
  function openDialog(html) {
    var d = dlg();
    d.innerHTML = html;
    if (!d.open) d.showModal();
    placeNearAnchor(d);
    var first = d.querySelector("input, select");
    if (first) first.focus();
  }
  function dlgHead(title) {
    return '<div class="dlg-head"><h2>' + esc(title) + '</h2><button type="button" data-close aria-label="' + esc(T.cancel) + '">×</button></div>';
  }

  var draft = null;

  function memberDialog() {
    if (draft.step === 1) {
      openDialog(dlgHead(T.dlgMember) +
        '<div class="dlg-body">' + steps(1) +
          "<label>" + esc(T.fullName) + '<input data-draft="name" value="' + esc(draft.name) + '" maxlength="60"></label>' +
          '<div class="form-row"><label>' + esc(T.phone) + '<input data-draft="phone" inputmode="tel" value="' + esc(draft.phone) + '" maxlength="20"></label>' +
          "<label>" + esc(T.age) + '<input data-draft="age" type="number" min="10" max="99" value="' + esc(draft.age) + '"></label></div>' +
          "<label>" + esc(T.address) + '<input data-draft="address" value="' + esc(draft.address) + '" maxlength="80"></label>' +
          '<p class="hint" id="dlg-msg" aria-live="polite"></p>' +
        "</div>" +
        '<div class="dlg-foot"><button class="btn ghost" type="button" data-close>' + esc(T.cancel) + '</button><button class="btn" type="button" data-act="draft-next">' + esc(T.next) + " →</button></div>");
    } else {
      var n = draft.samples;
      openDialog(dlgHead(T.dlgMember) +
        '<div class="dlg-body">' + steps(2) +
          '<div class="enroll"><div class="scanner' + (n >= 4 ? " ok" : "") + '" id="enroll-scanner">' + I.finger + "</div><div>" +
            '<p class="hint">' + esc(T.enrollHint) + "</p>" +
            '<div class="samples">' + [1, 2, 3, 4].map(function (i) { return "<i" + (i <= n ? ' class="on"' : "") + "></i>"; }).join("") + "</div>" +
            '<p style="margin:0 0 0.6rem;font-weight:600" aria-live="polite">' + esc(n >= 4 ? T.templateReady : T.sampleOf(Math.min(n + 1, 4))) + "</p>" +
            '<button class="btn ghost" type="button" data-act="sample"' + (n >= 4 ? " disabled" : "") + ">" + esc(T.placeFinger) + "</button>" +
          "</div></div>" +
        "</div>" +
        '<div class="dlg-foot"><button class="btn ghost" type="button" data-act="draft-back">← ' + esc(T.back) + '</button><button class="btn" type="button" data-act="draft-save"' + (n >= 4 ? "" : " disabled") + ">" + esc(T.save) + "</button></div>");
    }
    function steps(on) {
      return '<div class="steps"><span class="' + (on === 1 ? "on" : "") + '"><i>1</i>' + esc(T.step1) + '</span><span class="' + (on === 2 ? "on" : "") + '"><i>2</i>' + esc(T.step2) + "</span></div>";
    }
  }

  var payDraft = null;

  function payDialog() {
    var m = memberById(payDraft.member);
    var pl = planById(payDraft.plan);
    var fecha = payDraft.date;
    var v = pl ? calcularVigencia(m.inicio, m.fin, fecha, pl.dur, pl.unit) : null;
    openDialog(dlgHead(T.dlgPay + " · " + m.name) +
      '<div class="dlg-body">' +
        "<label>" + esc(T.plan) + '<select data-pay="plan">' + db.plans.map(function (p) {
          return '<option value="' + p.id + '"' + (p.id === payDraft.plan ? " selected" : "") + ">" + esc(p.name + " · " + unitLabel(p)) + "</option>";
        }).join("") + "</select></label>" +
        '<div class="form-row"><label>' + esc(T.cols.price) + '<input value="' + (pl ? money(pl.price) : "") + '" readonly></label>' +
        "<label>" + esc(T.payDate) + '<input type="date" data-pay="date" value="' + iso(fecha) + '"></label></div>' +
        (v ? '<div class="preview"><b>' + esc(T.preview) + ":</b> " + fmt(v.inicio) + " → " + fmt(v.fin) + "<br>" + (v.conservados > 0 ? T.keep(v.conservados) : esc(T.fresh)) + "</div>" : "") +
      "</div>" +
      '<div class="dlg-foot"><button class="btn ghost" type="button" data-close>' + esc(T.cancel) + '</button><button class="btn" type="button" data-act="pay-confirm"' + (pl ? "" : " disabled") + ">" + esc(T.registerPay) + "</button></div>");
  }

  // Mirrors Miembros_Conexion.RegistrarPago: one transaction, member row locked, validity computed inside it.
  function registrarPago(memberId, planId, fechaPago) {
    var m = memberById(memberId), pl = planById(planId);
    var v = calcularVigencia(m.inicio, m.fin, fechaPago, pl.dur, pl.unit);
    var t0 = new Date();
    var ts = function () { return '<span class="cm">-- ' + t0.toLocaleTimeString() + "</span>"; };
    logLines = [
      ts(),
      '<span class="kw">BEGIN TRANSACTION</span>;',
      '<span class="kw">SELECT</span> FechaInicio, FechaFin <span class="kw">FROM</span> Miembros <span class="kw">WITH (UPDLOCK, ROWLOCK)</span> <span class="kw">WHERE</span> Id = ' + m.id + ";",
      '<span class="cm">   → ' + fmt(m.inicio) + ", " + fmt(m.fin) + "</span>",
      '<span class="kw">SELECT</span> Duracion, UnidadDuracion, Precio <span class="kw">FROM</span> Membresias <span class="kw">WHERE</span> Id = ' + pl.id + ";",
      '<span class="cm">   → ' + pl.dur + ", '" + (pl.unit === "months" ? "Meses" : "Días") + "', " + pl.price.toFixed(2) + "</span>",
      '<span class="cm">-- VigenciaCalculador.CalcularVigencia → ' + fmt(v.inicio) + " … " + fmt(v.fin) + (v.conservados ? " (" + v.conservados + (lang === "es" ? " días conservados)" : " days kept)") : "") + "</span>",
      '<span class="kw">UPDATE</span> Miembros <span class="kw">SET</span> FechaInicio = \'' + iso(v.inicio) + "', FechaFin = '" + iso(v.fin) + "', IdMembresia = " + pl.id + ", Estado = 'Activo' <span class=\"kw\">WHERE</span> Id = " + m.id + ";",
      '<span class="kw">INSERT INTO</span> Pagos (IdMembresia, Fecha, Monto) <span class="kw">VALUES</span> (' + pl.id + ", '" + iso(fechaPago) + "', " + pl.price.toFixed(2) + ");",
      '<span class="ok">COMMIT</span>;  <span class="cm">-- NotificadorCambioMiembro.Notificar()</span>'
    ];
    m.inicio = v.inicio;
    m.fin = v.fin;
    m.plan = pl.id;
    db.payments.push({ id: db.seq.payment++, member: m.id, plan: pl.id, date: fechaPago, amount: pl.price });
    return v;
  }

  /* ---------- events ---------- */

  root.addEventListener("click", function (e) {
    var hit = e.target.closest("button, summary");
    if (hit && !hit.closest("dialog")) {
      anchorY = e.clientY || hit.getBoundingClientRect().top + window.scrollY;
    }
    var b = e.target.closest("button");
    if (!b || b.disabled) return;
    if (b.hasAttribute("data-view")) { go(b.getAttribute("data-view")); return; }
    if (b.hasAttribute("data-close")) { dlg().close(); return; }
    if (b.hasAttribute("data-reset")) { seed(); accessState = { who: "", result: null }; go(view); return; }
    var act = b.getAttribute("data-act");
    var id = Number(b.getAttribute("data-id"));

    if (act === "add-member") {
      draft = { step: 1, name: "", phone: "", address: "", age: "", samples: 0 };
      memberDialog();
    } else if (act === "draft-next") {
      if (!draft.name.trim()) {
        document.getElementById("dlg-msg").textContent = T.required;
        dlg().querySelector('[data-draft="name"]').focus();
        return;
      }
      draft.step = 2; memberDialog();
    } else if (act === "draft-back") {
      draft.step = 1; memberDialog();
    } else if (act === "sample") {
      var sc = document.getElementById("enroll-scanner");
      sc.classList.add("scanning");
      b.disabled = true;
      setTimeout(function () { draft.samples++; memberDialog(); }, 650);
    } else if (act === "draft-save") {
      var m = { id: db.seq.member++, name: draft.name.trim(), phone: draft.phone, address: draft.address, age: draft.age, plan: null, inicio: null, fin: null, enrolled: true };
      db.members.push(m);
      dlg().close();
      memberFilter = { q: "", st: "all" };
      renderView("m" + m.id);
      toast(T.memberAdded(esc(m.name)));
    } else if (act === "refresh") {
      renderView();
      toast(esc(T.statusesUpdated(db.members.filter(function (x) { return x.inicio && x.fin; }).length)));
    } else if (act === "pay") {
      var mm = memberById(id);
      payDraft = { member: id, plan: mm.plan || db.plans[0] && db.plans[0].id, date: TODAY };
      payDialog();
    } else if (act === "pay-confirm") {
      var v = registrarPago(payDraft.member, payDraft.plan, payDraft.date);
      dlg().close();
      renderView("m" + payDraft.member);
      root.querySelector(".log").open = true;
      toast(T.paid(esc(memberById(payDraft.member).name), fmt(v.fin)));
    } else if (act === "del-member") {
      db.members = db.members.filter(function (x) { return x.id !== id; });
      renderView();
    } else if (act === "del-plan") {
      var affected = 0;
      db.members.forEach(function (x) { if (x.plan === id) { x.plan = null; x.inicio = null; x.fin = null; affected++; } });
      db.plans = db.plans.filter(function (p) { return p.id !== id; });
      renderView();
      toast(esc(T.planDeleted(affected)));
    } else if (act === "del-visit") {
      db.visits = db.visits.filter(function (x) { return x.id !== id; });
      renderView();
    } else if (act === "scan") {
      var who = accessState.who;
      accessState.result = "scanning";
      renderView();
      setTimeout(function () {
        accessState.result = who === "x" ? { none: true } : { id: Number(who) };
        if (view === "access") renderView();
      }, 1300);
    }
  });

  root.addEventListener("input", function (e) {
    var el = e.target;
    if (el.hasAttribute("data-draft")) { draft[el.getAttribute("data-draft")] = el.value; return; }
    if (el.getAttribute("data-filter") === "q") {
      memberFilter.q = el.value;
      var pos = el.selectionStart;
      renderView();
      var again = root.querySelector('[data-filter="q"]');
      again.focus();
      try { again.setSelectionRange(pos, pos); } catch (err) {}
    }
  });

  root.addEventListener("change", function (e) {
    var el = e.target;
    if (el.getAttribute("data-filter") === "st") { memberFilter.st = el.value; renderView(); }
    else if (el.getAttribute("data-pay") === "plan") { payDraft.plan = Number(el.value); payDialog(); }
    else if (el.getAttribute("data-pay") === "date" && el.value) { payDraft.date = fromIso(el.value); payDialog(); }
    else if (el.hasAttribute("data-range") && el.value) { paymentsRange[el.getAttribute("data-range")] = fromIso(el.value); renderView(); }
    else if (el.getAttribute("data-access") === "who") { accessState = { who: el.value, result: null }; renderView(); }
  });

  root.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, data = new FormData(f);
    if (f.getAttribute("data-form") === "plan") {
      var p = { id: db.seq.plan++, name: String(data.get("name")).trim(), dur: Math.max(1, parseInt(data.get("dur"), 10) || 1), unit: data.get("unit"), price: Math.max(0, parseFloat(data.get("price")) || 0) };
      if (!p.name) return;
      db.plans.push(p);
      renderView("p" + p.id);
    } else if (f.getAttribute("data-form") === "visit") {
      var v = { id: db.seq.visit++, name: String(data.get("name")).trim(), price: Math.max(0, parseFloat(data.get("price")) || 0), date: data.get("date") ? fromIso(data.get("date")) : TODAY };
      if (!v.name) return;
      db.visits.push(v);
      renderView("v" + v.id);
    }
  });

  /* ---------- go ---------- */

  seed();
  shell();
  go("home");
  if (embed && "ResizeObserver" in window) {
    new ResizeObserver(reportHeight).observe(document.getElementById("sim"));
  }
  window.addEventListener("load", reportHeight);
  reportHeight();
})();
