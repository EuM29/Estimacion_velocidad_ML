document.body.insertAdjacentHTML("beforeend", layout);
const $ = (s) => document.querySelector(s);
const menu = $("#menu"),
  navBar = $("nav"),
  dialog = $("dialog");
function toggle(open) {
  navBar.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.onclick = () => {
  const open = !navBar.classList.contains("open");
  toggle(open);
  if (open) navBar.querySelector("a").focus();
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navBar.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener("focusin", (e) => {
  if (!navBar.contains(e.target) && e.target !== menu) toggle(false);
});
function language(lang) {
  const anchor = [
    ...document.querySelectorAll("section,details,figure,article,h3"),
  ]
    .filter((el) => el.getBoundingClientRect().top <= 110)
    .pop();
  const before = anchor?.getBoundingClientRect().top;
  document.documentElement.lang = lang;
  const locale = Number(lang === "en");
  document.title = (page ? pages[page][locale] + " · " : "") + siteName[locale];
  $("meta[name=description]").content = document.title;
  for (const id of ["es", "en"])
    $("#" + id).setAttribute("aria-pressed", id === lang);
  document.querySelectorAll("[data-es]").forEach((el) => {
    const label = el.dataset[lang];
    el.setAttribute(
      "aria-label",
      el.classList.contains("zoom")
        ? (lang === "es" ? "Ampliar · " : "Enlarge · ") + label
        : label,
    );
    if (el.matches(".zoom")) el.querySelector("img").alt = label;
  });
  if (!page) $("#resumen + figure img").src = "assets/fig/" + lang + ".svg";
  if (anchor)
    window.scrollBy({
      top: anchor.getBoundingClientRect().top - before,
      behavior: "instant",
    });
}
for (const id of ["es", "en"])
  $("#" + id).onclick = () => {
    language(id);
    pref("lang", id);
  };
language(pref("lang") === "en" ? "en" : "es");
const media = matchMedia("(prefers-color-scheme: dark)");
function theme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  $("#theme").textContent = dark ? "☀" : "☾";
  $("#theme").setAttribute("aria-pressed", dark);
}
theme(pref("theme") ? pref("theme") === "dark" : media.matches);
media.onchange = () => {
  if (!pref("theme")) theme(media.matches);
};
$("#theme").onclick = () => {
  theme(document.documentElement.dataset.theme !== "dark");
  pref("theme", document.documentElement.dataset.theme);
};
document.querySelectorAll(".zoom").forEach(
  (btn) =>
    (btn.onclick = () => {
      const img = btn.querySelector("img");
      $("#full").href = $("dialog img").src = img.src;
      $("dialog img").alt = img.alt;
      dialog.showModal();
    }),
);
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
function locationTarget() {
  const el = document.getElementById(location.hash.slice(1));
  if (el) el.scrollIntoView();
}
window.addEventListener("load", locationTarget);
window.onpageshow = (e) => {
  if (e.persisted) {
    language(pref("lang") === "en" ? "en" : "es");
    theme(pref("theme") ? pref("theme") === "dark" : media.matches);
  }
};
