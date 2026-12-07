const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const form = document.querySelector("#enquiry-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const type = String(data.get("enquiryType") || "Enquiry");
    const message = String(data.get("message") || "").trim();

    // Replace this placeholder with an approved, working business email before publishing.
    const businessEmail = "REPLACE-WITH-YOUR-BUSINESS-EMAIL@example.com";

    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Afrivant Global website enquiry — ${type}`);
    const body = encodeURIComponent(
      `Name: ${name}\nBusiness email: ${email}\nEnquiry type: ${type}\n\nMessage:\n${message}`
    );

    if (businessEmail.includes("REPLACE-WITH-YOUR-BUSINESS-EMAIL")) {
      const note = document.querySelector("#form-note");
      note.textContent = "The form is ready, but the business email has not been configured yet. Add your approved business email in script.js before publishing.";
      note.setAttribute("role", "alert");
      return;
    }

    window.location.href = `mailto:${businessEmail}?subject=${subject}&body=${body}`;
  });
}
