(function () {
  // Mobile "Menu" toggle for tab bar
  const menuBtn = document.getElementById("menuBtn");
  const tabbar = document.getElementById("tabbar");

  if (menuBtn && tabbar) {
    menuBtn.addEventListener("click", () => {
      const open = tabbar.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // Tabs logic
  const tabs = Array.from(document.querySelectorAll(".tabbar .tab"));
  const panels = Array.from(document.querySelectorAll(".panel"));
  const statusNote = document.getElementById("statusNote");

  const tabDescriptions = {
    overview:
      "You are viewing Overview. This explains the portfolio purpose and how the tab layout supports assessment review and viva clarity.",
    outcomes:
      "You are viewing Outcomes. This section maps specific portfolio elements to CS67 learning outcomes using academic explanation.",
    progress:
      "You are viewing Progress. This includes interactive skill meters that update live to demonstrate DOM manipulation and event handling.",
    testing:
      "You are viewing Testing. This documents how responsiveness, interaction behaviour, and accessibility were verified for reliability.",
    contact:
      "You are viewing Contact. This contains a validated form to demonstrate client-side input checking and clear error feedback."
  };

  function setActiveTab(tabName) {
    tabs.forEach((t) => {
      const isActive = t.dataset.tab === tabName;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", String(isActive));
    });

    panels.forEach((p) => {
      const isActive = p.dataset.panel === tabName;
      p.classList.toggle("active", isActive);
    });

    // Update status note
    if (statusNote) {
      const label = tabName.charAt(0).toUpperCase() + tabName.slice(1);
      statusNote.innerHTML =
        `You are viewing <strong>${label}</strong>. ` + (tabDescriptions[tabName] || "");
    }

    // Close mobile menu after selection
    if (tabbar && tabbar.classList.contains("open")) {
      tabbar.classList.remove("open");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }
  }

  tabs.forEach((t) => {
    t.addEventListener("click", () => setActiveTab(t.dataset.tab));
  });

  // Progress slider -> bar + number update
  const sliders = Array.from(document.querySelectorAll('input[type="range"][data-meter]'));

  function updateMeter(key, value) {
    const fill = document.getElementById(`fill-${key}`);
    const val = document.getElementById(`val-${key}`);
    if (fill) fill.style.width = `${value}%`;
    if (val) val.textContent = String(value);
  }

  sliders.forEach((s) => {
    const key = s.dataset.meter;
    updateMeter(key, s.value);

    s.addEventListener("input", () => {
      updateMeter(key, s.value);
    });
  });

  // Form validation (different rules/wording from Sandeep)
  const form = document.getElementById("form");
  if (!form) return;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const msg = document.getElementById("msg");

  const nameErr = document.getElementById("nameErr");
  const emailErr = document.getElementById("emailErr");
  const msgErr = document.getElementById("msgErr");
  const formStatus = document.getElementById("formStatus");

  function validEmail(x) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(x).trim());
  }
  function setErr(el, text) {
    el.textContent = text;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (formStatus) formStatus.textContent = "";
    setErr(nameErr, "");
    setErr(emailErr, "");
    setErr(msgErr, "");

    let ok = true;

    if (name.value.trim().length < 3) {
      setErr(nameErr, "Name must be at least 3 characters for this validation demo.");
      ok = false;
    }

    if (!validEmail(email.value)) {
      setErr(emailErr, "Enter a valid email format (e.g., example@mail.com).");
      ok = false;
    }

    if (msg.value.trim().length < 20) {
      setErr(msgErr, "Message should be at least 20 characters to show meaningful feedback.");
      ok = false;
    }

    if (!ok) return;

    if (formStatus) {
      formStatus.textContent = "Validation passed successfully (coursework demonstration).";
    }
    form.reset();
  });
})();
