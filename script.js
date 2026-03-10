document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('evaluationForm');
  const statusMsg = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  // Mejora de UI: Al seleccionar una nota, animarla un poco
  const ratingInputs = document.querySelectorAll('input[type="radio"]');
  ratingInputs.forEach(input => {
    input.addEventListener('change', (e) => {
      // Remover pequeña vibración si ya la tenía algún span
      const parentGroup = e.target.closest('.rating-group');
      const spans = parentGroup.querySelectorAll('span');
      spans.forEach(s => s.style.transform = '');

      // Animar un poco el seleccionado (además del CSS)
      const selectedSpan = e.target.nextElementSibling;
      selectedSpan.style.transform = 'scale(1.1)';
      setTimeout(() => {
        // Volver a la escala definida por el css:hover/checked (1.05)
        selectedSpan.style.transform = 'scale(1.05)';
      }, 200);
    });
  });

  // Validar y dejar enviar de forma nativa a Formspree
  form.addEventListener('submit', function (e) {
    const formData = new FormData(form);
    const names = ['limpieza', 'atencion', 'profesionalidad', 'trato', 'espera', 'calidad'];

    for (let name of names) {
      if (!formData.get(name)) {
        e.preventDefault(); // Detenemos el envío solo si faltan datos
        statusMsg.textContent = 'Por favor, puntúa todas las categorías antes de enviar.';
        statusMsg.className = 'form-status error';
        return;
      }
    }

    // Si todo está bien, permitimos que el formulario se envíe de forma nativa
    // Formspree se encargará de redirigir a su página de "Gracias".
    submitBtn.textContent = 'Enviando...';
  });
});
