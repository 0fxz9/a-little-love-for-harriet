// Set unlocked to true for a day when you're ready to share it.
const DAYS_CONFIG = [
  { day: 1, date: "2026-12-24", label: "December 24", unlocked: true, items: [
    { title: "Today's Letter", image: "./assets/day-01/letter.jpg", note: "" },
    { title: "The First Drawing I Made for You", image: "./assets/day-01/drawing.jpg", note: "The very first drawing I made for you. It had to be the memory for Day One." },
    { title: "A Photo I Love", image: "./assets/day-01/photo.jpg", note: "I love your eyes. You look so beautiful in this photo; I love seeing you like this." },
  ] },
  { day: 2, date: "2026-12-25", label: "December 25", unlocked: false, items: [
    { title: "Today's Letter", image: "./assets/day-02/letter.jpg", note: "" },
    { title: "Today's Drawing", image: "./assets/day-02/drawing.jpg", note: "" },
    { title: "A Photo I Love", image: "./assets/day-02/photo.jpg", note: "" },
  ] },
  { day: 3, date: "2026-12-26", label: "December 26", unlocked: false, items: [
    { title: "Today's Letter", image: "./assets/day-03/letter.jpg", note: "" },
    { title: "Today's Drawing", image: "./assets/day-03/drawing.jpg", note: "" },
    { title: "A Photo I Love", image: "./assets/day-03/photo.jpg", note: "" },
  ] },
  { day: 4, date: "2026-12-27", label: "December 27", unlocked: false, items: [
    { title: "Today's Letter", image: "./assets/day-04/letter.jpg", note: "" },
    { title: "Today's Drawing", image: "./assets/day-04/drawing.jpg", note: "" },
    { title: "A Photo I Love", image: "./assets/day-04/photo.jpg", note: "" },
  ] },
  { day: 5, date: "2026-12-28", label: "December 28", unlocked: false, items: [
    { title: "Today's Letter", image: "./assets/day-05/letter.jpg", note: "" },
    { title: "Today's Drawing", image: "./assets/day-05/drawing.jpg", note: "" },
    { title: "A Photo I Love", image: "./assets/day-05/photo.jpg", note: "" },
  ] },
  { day: 6, date: "2026-12-29", label: "December 29", unlocked: false, items: [
    { title: "Today's Letter", image: "./assets/day-06/letter.jpg", note: "" },
    { title: "Today's Drawing", image: "./assets/day-06/drawing.jpg", note: "" },
    { title: "A Photo I Love", image: "./assets/day-06/photo.jpg", note: "" },
  ] },
  { day: 7, date: "2026-12-30", label: "December 30", unlocked: false, items: [
    { title: "Today's Letter", image: "./assets/day-07/letter.jpg", note: "" },
    { title: "Today's Drawing", image: "./assets/day-07/drawing.jpg", note: "" },
    { title: "A Photo I Love", image: "./assets/day-07/photo.jpg", note: "" },
  ] },
  { day: 8, date: "2026-12-31", label: "December 31", unlocked: false, items: [
    { title: "Today's Letter", image: "./assets/day-08/letter.jpg", note: "" },
    { title: "Today's Drawing", image: "./assets/day-08/drawing.jpg", note: "" },
    { title: "A Photo I Love", image: "./assets/day-08/photo.jpg", note: "" },
  ] },
  { day: 9, date: "2027-01-01", label: "January 1", unlocked: false, items: [
    { title: "Today's Letter", image: "./assets/day-09/letter.jpg", note: "" },
    { title: "Today's Drawing", image: "./assets/day-09/drawing.jpg", note: "" },
    { title: "A Photo I Love", image: "./assets/day-09/photo.jpg", note: "" },
  ] },
];

const ITEM_ICONS = ["✉", "✎", "♡"];
const PROGRESS_STORAGE_KEY = "harriet-calendar-opened-days";
const openedDays = new Set();
let selectedDay = null;
const calendarGrid = document.querySelector("#calendar-grid");
const details = document.querySelector("#day-details");
const progressFill = document.querySelector("#progress-fill");
const progressLabel = document.querySelector("#progress-label");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxZoom = document.querySelector("#lightbox-zoom");
const music = document.querySelector("#background-music");
const musicToggle = document.querySelector("#music-toggle");
const musicLabel = musicToggle.querySelector(".music-label");
const musicStatus = document.querySelector("#music-status");
const menuToggle = document.querySelector("#menu-toggle");
const siteNav = document.querySelector("#site-nav");
const reasonText = document.querySelector("#reason-text");
const reasons = [
  "I love your eyes.",
  "I love your British accent.",
  "Cooper is so sweet.",
  "I love how you look in this photo.",
  "I love hearing you talk about the things that excite you.",
  "You make even an ordinary day feel special.",
];
let reasonIndex = 0;

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
  siteNav.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  siteNav.classList.toggle("is-open", !isOpen);
});
siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
document.querySelector("#reason-button").addEventListener("click", () => {
  reasonIndex = (reasonIndex + 1) % reasons.length;
  reasonText.classList.remove("reason-change");
  void reasonText.offsetWidth;
  reasonText.textContent = reasons[reasonIndex];
  reasonText.classList.add("reason-change");
});

function restoreProgress() {
  try {
    const savedDays = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) || "[]");
    if (!Array.isArray(savedDays)) throw new TypeError("Saved progress must be a list.");
    savedDays.filter((day) => Number.isInteger(day) && day >= 1 && day <= DAYS_CONFIG.length)
      .forEach((day) => openedDays.add(day));
  } catch {
    musicStatus.textContent = "Saved progress is unavailable in this browser.";
  }
}

function getLondonDateKey() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function applyLondonAutoUnlock() {
  const today = getLondonDateKey();
  DAYS_CONFIG.forEach((day) => { day.unlocked = day.date <= today; });
}

// OPTIONAL: uncomment this line to unlock automatically at midnight in Europe/London.
// Manual unlocked flags above are used unless this line is enabled.
// applyLondonAutoUnlock();

function renderCalendar() {
  calendarGrid.innerHTML = DAYS_CONFIG.map((day) => {
    const locked = !day.unlocked;
    const selected = selectedDay === day.day;
    const opened = openedDays.has(day.day);
    const classes = ["day-card"];
    if (locked) classes.push("is-locked");
    if (selected) classes.push("is-selected");
    if (opened) classes.push("is-opened");
    const lockNote = locked
      ? `<span class="day-lock-note"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" stroke-width="1.4"/><path d="M5.2 7V4.8a2.8 2.8 0 0 1 5.6 0V7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>Opens on ${day.label}</span>`
      : `<span class="day-lock-note">${opened ? "Opened with love" : "Tap to open"}</span>`;
    return `<article class="${classes.join(" ")}" style="--card-index:${day.day}">
      ${locked ? '<span class="wax-seal" aria-hidden="true">✦</span>' : ""}
      <button class="day-card-button" type="button" data-day="${day.day}" ${locked ? "disabled" : `aria-expanded="${selected}" aria-controls="day-details"`}>
        <span class="day-number">${String(day.day).padStart(2, "0")}</span>
        <span class="day-date">${day.label}</span>${lockNote}
      </button></article>`;
  }).join("");

  calendarGrid.querySelectorAll(".day-card-button:not(:disabled)").forEach((button) => {
    button.addEventListener("click", () => {
      const dayNumber = Number(button.dataset.day);
      if (selectedDay === dayNumber) {
        details.close();
        return;
      }
      selectedDay = dayNumber;
      openedDays.add(selectedDay);
      renderCalendar();
      renderDetails();
      updateProgress();
    });
  });
}

function renderDetails() {
  const day = DAYS_CONFIG.find((entry) => entry.day === selectedDay);
  if (!day) {
    return;
  }
  details.innerHTML = `<button class="dialog-close" type="button" aria-label="Close day details">×</button>
    <div class="details-heading"><div><p class="eyebrow">a little piece of us</p><h2 id="day-dialog-title">Day ${String(day.day).padStart(2, "0")}</h2></div><p class="details-date">${day.label}</p></div>
    <div class="item-grid">${day.items.map((item, index) => `<article class="memory-card" style="--card-index:${index}">
      <h3>${item.title}</h3>
      <button class="artwork artwork-trigger" type="button" data-image="${item.image}" data-title="${item.title}" aria-label="View ${item.title.toLowerCase()} full screen">
        <span class="artwork-placeholder" aria-hidden="true"><span class="placeholder-icon">${ITEM_ICONS[index]}</span><span>A little memory for this day</span></span>
        <img src="${item.image}" alt="${item.title}" loading="lazy">
      </button>${item.note ? `<p class="memory-note">${item.note}</p>` : ""}
    </article>`).join("")}</div>`;

  details.querySelectorAll(".artwork img").forEach((image) => {
    image.addEventListener("load", () => {
      image.classList.add("is-loaded");
      image.closest(".artwork").classList.add("has-image");
    }, { once: true });
    image.addEventListener("error", () => {
      image.classList.remove("is-loaded");
      image.closest(".artwork").classList.remove("has-image");
    }, { once: true });
  });
  details.querySelectorAll(".artwork-trigger").forEach((button) => {
    button.addEventListener("click", () => openLightbox(button));
  });
  details.querySelector(".dialog-close").addEventListener("click", () => details.close());
  if (!details.open) details.showModal();
}

function updateProgress() {
  const count = openedDays.size;
  progressLabel.textContent = `${count} of ${DAYS_CONFIG.length} days opened`;
  progressFill.style.width = `${count / DAYS_CONFIG.length * 100}%`;
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify([...openedDays]));
  } catch {
    musicStatus.textContent = "Progress could not be saved in this browser.";
  }
}

function openLightbox(button) {
  const image = button.querySelector("img");
  if (!image.classList.contains("is-loaded")) return;
  lightboxImage.src = button.dataset.image;
  lightboxImage.alt = image.alt;
  lightboxTitle.textContent = button.dataset.title;
  lightboxZoom.classList.remove("is-zoomed");
  lightboxZoom.setAttribute("aria-label", `Zoom ${button.dataset.title.toLowerCase()}`);
  lightbox.showModal();
}

details.addEventListener("click", (event) => {
  if (event.target === details) details.close();
});
details.addEventListener("close", () => {
  selectedDay = null;
  renderCalendar();
  updateProgress();
  calendarGrid.querySelector(".day-card-button:not(:disabled)")?.focus();
});
document.querySelector("#lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => { if (event.target === lightbox) lightbox.close(); });
lightbox.addEventListener("close", () => {
  lightboxImage.removeAttribute("src");
  lightboxZoom.classList.remove("is-zoomed");
});
lightboxZoom.addEventListener("click", () => {
  const zoomed = lightboxZoom.classList.toggle("is-zoomed");
  lightboxZoom.setAttribute("aria-label", zoomed ? "Zoom out image" : "Zoom image");
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
    } catch {
      musicStatus.textContent = "Your browser blocked the music. Tap “Our song” to listen.";
      return;
    }
    musicStatus.textContent = "";
    musicLabel.textContent = "Pause our song";
    musicToggle.setAttribute("aria-label", "Pause our song");
  } else {
    music.pause();
    musicLabel.textContent = "Our song";
    musicToggle.setAttribute("aria-label", "Play our song");
  }
});
music.addEventListener("error", () => { musicStatus.textContent = "Our song could not be loaded. Please try again later."; });
music.addEventListener("ended", () => {
  musicLabel.textContent = "Our song";
  musicToggle.setAttribute("aria-label", "Play our song");
});

async function attemptAutoplay() {
  try {
    await music.play();
    musicStatus.textContent = "";
    musicLabel.textContent = "Pause our song";
    musicToggle.setAttribute("aria-label", "Pause our song");
  } catch {
    musicStatus.textContent = "Autoplay may be blocked. Tap “Our song” to listen.";
  }
}

restoreProgress();
renderCalendar();
updateProgress();
attemptAutoplay();
