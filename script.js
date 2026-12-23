/* EVENTORA — shared site interactions */
const navGroups = [
  { label: "Home", href: "index.html" },
  { label: "Events", children: [
    ["All Events", "events.html"],
    ["Weddings & Engagements", "weddings.html"],
    ["Birthdays & Private Celebrations", "birthdays.html"],
    ["Corporate & University", "corporate.html"],
    ["Destination Events", "destination.html"]
  ]},
  { label: "Services", children: [
    ["All Services", "services.html"],
    ["Venue Selection", "venues.html"],
    ["Decoration", "decoration.html"],
    ["Catering", "catering.html"]
  ]},
  { label: "Gallery", href: "gallery.html" },
  { label: "About Us", href: "about.html" },
  { label: "Contact", href: "contact.html" }
];

const currentPage = document.body.dataset.page || location.pathname.split("/").pop() || "index.html";
const isChildActive = group => group.children?.some(([, href]) => href === currentPage);
const headerTarget = document.getElementById("site-header");

if (headerTarget) {
  headerTarget.innerHTML = `
    <header class="site-header">
      <div class="nav-wrap">
        <a class="brand" href="index.html" aria-label="EVENTORA home">EVENTORA<small>EVENTS, THOUGHTFULLY MADE</small></a>
        <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
        <nav class="nav-links" aria-label="Main navigation">
          ${navGroups.map(group => group.children
            ? `<div class="nav-dropdown ${isChildActive(group) ? "active" : ""}">
                 <button class="dropdown-toggle" type="button" aria-expanded="false">${group.label}<span class="chevron">⌄</span></button>
                 <div class="dropdown-menu">
                   ${group.children.map(([label, href]) => `<a href="${href}" class="${currentPage === href ? "active" : ""}">${label}</a>`).join("")}
                 </div>
               </div>`
            : `<a href="${group.href}" class="${currentPage === group.href ? "active" : ""}">${group.label}</a>`
          ).join("")}
          <div class="mobile-account-links"><a href="login.html">Log In</a><a href="signup.html">Sign Up</a><a href="booking.html">Plan an Event ↗</a></div>
        </nav>
        <div class="nav-actions"><a href="login.html">LOG IN</a><a href="signup.html">SIGN UP</a><a class="nav-cta" href="booking.html">PLAN AN EVENT ↗</a></div>
      </div>
    </header>`;
}

const footerTarget = document.getElementById("site-footer");
if (footerTarget) {
  footerTarget.innerHTML = `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-col"><div class="footer-brand">EVENTORA</div><p>Thoughtful planning. Considered details.<br>Beautifully remembered moments.</p></div>
        <div class="footer-col"><h4>EXPLORE</h4><a href="events.html">Our events</a><a href="services.html">Our services</a><a href="gallery.html">Gallery</a><a href="about.html">About EVENTORA</a></div>
        <div class="footer-col"><h4>PLAN WITH US</h4><a href="venues.html">Venue selection</a><a href="decoration.html">Decoration</a><a href="catering.html">Catering</a><a href="booking.html">Booking enquiry</a></div>
        <div class="footer-col"><h4>CONNECT</h4><a href="contact.html">Contact us</a><a href="login.html">Log in</a><a href="signup.html">Create account</a><p>Karachi, Pakistan</p></div>
      </div>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} EVENTORA. Academic project demonstration.</span><span>Designed with intention · Made for moments</span></div>
    </footer>`;
}

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "×" : "☰";
  });
}

document.querySelectorAll(".dropdown-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const parent = button.closest(".nav-dropdown");
    const open = parent.classList.toggle("dropdown-open");
    button.setAttribute("aria-expanded", String(open));
  });
});

document.querySelectorAll(".demo-form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const feedback = form.querySelector(".form-feedback");
    if (feedback) feedback.textContent = "Thank you! This demo form is working on the front end. Connect a backend to receive and save submissions.";
    form.reset();
  });
});
