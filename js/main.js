// Iris Tech main page: mobile menu, pricing tabs, contact form

// Paste your Formspree form ID here (the part after formspree.io/f/).
// Leave it empty to fall back to opening the visitor's email app.
const FORMSPREE_ID = "";
const CONTACT_EMAIL = "help@iristsc.com";

// Mobile menu
const links = document.getElementById("navLinks");
document.getElementById("menuBtn").addEventListener("click", () => links.classList.toggle("open"));
links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));

// Pricing tabs
const tabs = [...document.querySelectorAll('[role="tab"]')];
const selectTab = tab => {
  tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  });
};
tabs.forEach((t, i) => {
  t.addEventListener("click", () => selectTab(t));
  t.addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
    selectTab(next); next.focus();
  });
});
document.querySelectorAll("[data-tab]").forEach(a =>
  a.addEventListener("click", () => selectTab(document.getElementById(a.dataset.tab)))
);

// Pricing buttons pre-select the matching service in the form
const serviceSelect = document.getElementById("service");
document.querySelectorAll("[data-pick]").forEach(b =>
  b.addEventListener("click", () => { serviceSelect.value = b.dataset.pick; })
);

// Contact form
const form = document.getElementById("bookForm");
const msg = document.getElementById("formMsg");
const btn = document.getElementById("sendBtn");

form.addEventListener("submit", async e => {
  e.preventDefault();
  const f = form;
  const subject = "Iris Tech request: " + f.service.value;

  if (!FORMSPREE_ID) {
    const body =
      "Name: " + f.name.value + "\n" +
      "Email: " + f.email.value + "\n" +
      "Business: " + f.business.value + "\n" +
      "Town: " + f.town.value + "\n" +
      "Service: " + f.service.value + "\n\n" +
      f.message.value;
    window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    msg.className = "form-msg";
    msg.textContent = "Your email app should open with your request ready to send.";
    return;
  }

  btn.disabled = true;
  btn.textContent = "Sending...";
  try {
    const data = new FormData(f);
    data.append("_subject", subject);
    const res = await fetch("https://formspree.io/f/" + FORMSPREE_ID, {
      method: "POST", body: data, headers: { Accept: "application/json" }
    });
    if (!res.ok) throw new Error("Request failed");
    f.reset();
    msg.className = "form-msg ok";
    msg.textContent = "Thanks! Your request was sent. I'll reply by email soon.";
  } catch (err) {
    msg.className = "form-msg err";
    msg.textContent = "Something went wrong. Please email " + CONTACT_EMAIL + " instead.";
  } finally {
    btn.disabled = false;
    btn.textContent = "Send Request";
  }
});