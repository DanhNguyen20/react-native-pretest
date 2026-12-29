document.querySelectorAll(".alert").forEach(el => {
  setTimeout(() => { el.style.opacity = "0"; el.style.transform = "translateY(-5px)"; }, 4500);
  setTimeout(() => el.remove(), 5000);
});
document.querySelectorAll("form").forEach(form => {
  form.addEventListener("submit", () => {
    const btn = form.querySelector('button[type="submit"],button:not([type])');
    if (btn && !btn.dataset.noLoading) { btn.dataset.noLoading = "1"; btn.style.opacity = ".7"; }
  });
});
