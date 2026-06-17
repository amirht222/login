export function showFieldError(input, errorElement, message) {
  input.classList.add("input-error");

  errorElement.textContent = message;
  errorElement.classList.remove("hidden");
}

export function clearFieldError(input, errorElement) {
  input.classList.remove("input-error");

  errorElement.textContent = "";
  errorElement.classList.add("hidden");
}

export function setButtonLoading(button, loading) {
  const originalText = button.dataset.originalText || button.innerHTML;

  button.dataset.originalText = originalText;

  button.disabled = loading;

  button.innerHTML = loading
    ? `
      <div class="dot-loader">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
    `
    : originalText;
}
