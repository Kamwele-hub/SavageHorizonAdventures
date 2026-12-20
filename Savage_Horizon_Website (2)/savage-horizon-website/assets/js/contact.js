/* Contact form: opens the visitor's email app or WhatsApp with the message filled in. */
(function () {
  var form = document.getElementById("contact-form"), C = SH.company;
  function text() {
    return "Message for " + C.name + "\n\nName: " + form.name.value.trim() + "\nEmail: " + form.email.value.trim() + "\nPhone: " + (form.phone.value.trim() || "not given") + "\nTopic: " + form.topic.value + "\n\n" + form.message.value.trim();
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(form.topic.value + " from " + form.name.value.trim()) + "&body=" + encodeURIComponent(text());
  });
  document.getElementById("wa").addEventListener("click", function () {
    if (!form.reportValidity()) return;
    window.open("https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text()), "_blank", "noopener");
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-phone]"), function (el) { el.textContent = C.phone; el.href = "tel:" + C.phone.replace(/\s/g, ""); });
  Array.prototype.forEach.call(document.querySelectorAll("[data-email]"), function (el) { el.textContent = C.email; el.href = "mailto:" + C.email; });
})();
