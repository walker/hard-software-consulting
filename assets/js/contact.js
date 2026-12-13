document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const fields = new FormData(form);
  const body = [
    `Name: ${fields.get("name")}`,
    `Organization: ${fields.get("organization")}`,
    `Email: ${fields.get("email")}`,
    "",
    "Message:",
    fields.get("message"),
  ].join("\n");
  const subject = "Small-Government Cyber Readiness Sprint inquiry";

  window.location.href = `mailto:info@hardworking.life?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
