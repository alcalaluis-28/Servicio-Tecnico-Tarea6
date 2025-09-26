// Validaciones Bootstrap + confirmación de contraseña
(() => {
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', e => {
      const pwd = form.querySelector('#pwd');
      const pwd2 = form.querySelector('#pwd2');
      if (pwd && pwd2) {
        if (pwd.value !== pwd2.value) {
          pwd2.setCustomValidity('No coincide');
        } else {
          pwd2.setCustomValidity('');
        }
      }
      if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });
})();
