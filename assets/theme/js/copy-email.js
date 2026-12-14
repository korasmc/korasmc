document.addEventListener("click", async (event) => {
  const link = event.target instanceof Element
    ? event.target.closest("[data-copy-email]")
    : null;
  if (!link) return;

  event.preventDefault();
  const email = link.dataset.copyEmail;
  if (!email) return;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(email);
    } else if (!copyToClipboard(email)) {
      throw new Error("Clipboard unavailable");
    }
    showCopyStatus(link);
  } catch {
    if (copyToClipboard(email)) {
      showCopyStatus(link);
      return;
    }
    window.alert(`No se pudo copiar el correo. Puedes copiarlo manualmente: ${email}`);
  }
});

function copyToClipboard(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    textarea.remove();
  }
}

function showCopyStatus(link) {
  const originalText = link.dataset.originalText || link.textContent;
  link.dataset.originalText = originalText;
  link.textContent = "¡Correo copiado!";
  window.clearTimeout(link.copyResetTimer);
  link.copyResetTimer = window.setTimeout(() => {
    link.textContent = originalText;
    delete link.dataset.originalText;
  }, 2000);
}
