/* ===== EDIT YOUR DETAILS HERE ===== */
const SITE = {
  phone: "919999999999", // country code + number, no + or spaces
  phoneShow: "+91 99999 99999",
  email: "info@example.com",
  address: "Aharkhera, Narmadapuram, Madhya Pradesh",
  bank: {
    name: "Murlidhar Gaushala Dhenurdham",
    acc: "XXXXXXXXXXXX",
    ifsc: "XXXX0000000",
    bankName: "Your Bank, Branch",
    upi: "yourupi@bank",
  },
};
const pages = [
  ["index.html", "Home"],
  ["about.html", "About"],
  ["rooms.html", "Rooms"],
  ["gaushala.html", "Gaushala"],
  ["gallery.html", "Gallery"],
  ["donate.html", "Donate"],
  ["contact.html", "Contact"],
];
const cur = location.pathname.split("/").pop() || "index.html";
const links = pages
  .map(
    ([h, t]) =>
      `<li><a href="${h}" class="${h === cur ? "on" : ""}">${t}</a></li>`,
  )
  .join("");
document.getElementById("hdr").innerHTML =
  `<div class="wrap nav"><a href="index.html" class="brand">Murlidhar Home Stay<small>Murlidhar Gaushala Dhenurdham</small></a>
<nav><button class="burger" aria-label="Menu" aria-expanded="false">☰</button><ul>${links}<li><a class="btn" href="contact.html">Book now</a></li></ul></nav></div>`;
document.getElementById("ftr").innerHTML =
  `<div class="wrap"><div class="g3"><div><h3>Murlidhar Gaushala Dhenurdham</h3><p>Indigenous cattle care, sustainable farming and a peaceful village stay at Murlidhar Home Stay.</p></div>
<div><h3>Pages</h3><ul>${pages.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
<div><h3>Reach us</h3><ul><li>${SITE.address}</li><li><a href="tel:+${SITE.phone}">${SITE.phoneShow}</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li></ul></div></div>
<p class="copy">© ${new Date().getFullYear()} Murlidhar Gaushala Dhenurdham &amp; Murlidhar Home Stay. All rights reserved.</p></div>
<div class="sticky"><a href="tel:+${SITE.phone}">📞 Call</a><a href="https://wa.me/${SITE.phone}">WhatsApp</a></div>`;
const b = document.querySelector(".burger"),
  u = document.querySelector("nav ul");
b.onclick = () => {
  const o = u.classList.toggle("open");
  b.setAttribute("aria-expanded", o);
};
document.querySelectorAll("[data-phone]").forEach((e) => {
  e.href = "tel:+" + SITE.phone;
  e.textContent = e.dataset.phone === "show" ? SITE.phoneShow : e.textContent;
});
document
  .querySelectorAll("[data-wa]")
  .forEach(
    (e) =>
      (e.href =
        "https://wa.me/" +
        SITE.phone +
        "?text=" +
        encodeURIComponent(e.dataset.wa)),
  );
const bk = document.getElementById("bank");
if (bk)
  bk.innerHTML = `<dt>Account name</dt><dd>${SITE.bank.name}</dd><dt>Account no.</dt><dd>${SITE.bank.acc}</dd><dt>IFSC</dt><dd>${SITE.bank.ifsc}</dd><dt>Bank</dt><dd>${SITE.bank.bankName}</dd><dt>UPI ID</dt><dd>${SITE.bank.upi}</dd>`;
const f = document.getElementById("enq");
if (f) {
  const t = new Date().toISOString().split("T")[0];
  f.querySelectorAll("input[type=date]").forEach((d) => (d.min = t));
  const q = new URLSearchParams(location.search).get("room");
  if (q) f.room.value = q;
  f.onsubmit = (e) => {
    e.preventDefault();
    const d = new FormData(f);
    const m = `Hello, I'd like to enquire about Murlidhar Home Stay.%0AName: ${d.get("name")}%0APhone: ${d.get("phone")}%0ARoom: ${d.get("room")}%0ACheck-in: ${d.get("in")}%0ACheck-out: ${d.get("out")}%0AGuests: ${d.get("guests")}%0AMessage: ${d.get("msg") || "-"}`;
    window.open("https://wa.me/" + SITE.phone + "?text=" + m, "_blank");
  };
}
/* scroll reveal */
(() => {
  const q = document.querySelectorAll(
    "section .wrap>h2,section .wrap>.lead,section .wrap>p,section .wrap>.row,section .wrap>.stats,section .wrap>.note,section .g2>*,section .g3>*,section .g4>*,section .gal>*",
  );
  const els = [...q].filter((e) => !e.closest(".hero"));
  if (
    !("IntersectionObserver" in window) ||
    matchMedia("(prefers-reduced-motion:reduce)").matches
  )
    return;
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((x) => {
        if (x.isIntersecting) {
          x.target.classList.add("in");
          io.unobserve(x.target);
        }
      }),
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  els.forEach((e) => {
    const i = [...e.parentNode.children].indexOf(e);
    e.style.setProperty("--d", Math.min(i * 0.09, 0.45) + "s");
    e.classList.add("rv");
    io.observe(e);
  });
})();
