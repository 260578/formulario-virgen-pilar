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

  // Interceptar el envío del formulario para validaciones extras si se desea
  form.addEventListener('submit', function(e) {
    // Para que Formspree controle la pantalla de éxito por defecto
    // podemos dejar que fluya normal.
    // Si queremos capturar via AJAX y mostrar éxito en la misma página:
    
    e.preventDefault(); // Comentar esta línea si deseas el redireccionamiento típico de Formspree

    // Validar que todas las categorías tengan nota (el requerido en HTML5 ya lo hace pero por si acaso)
    const formData = new FormData(form);
    const names = ['limpieza', 'atencion', 'profesionalidad', 'trato', 'espera', 'calidad'];
    
    for (let name of names) {
      if (!formData.get(name)) {
        statusMsg.textContent = 'Por favor, puntúa todas las categorías antes de enviar.';
        statusMsg.className = 'form-status error';
        return;
      }
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';
    statusMsg.textContent = '';
    statusMsg.className = 'form-status';

    // Enviar vía fetch a Formspree (AJAX)
    fetch(form.action, {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    }).then(response => {
      if (response.ok) {
        statusMsg.textContent = '¡Gracias por tu valoración! Tus respuestas han sido enviadas.';
        statusMsg.className = 'form-status success';
        form.reset();
        
        // Reset scale de spans
        document.querySelectorAll('span').forEach(s => s.style.transform = '');

        submitBtn.disabled = false;
        submitBtn.textContent = 'Enviar Valoración';
      } else {
        // Formspree puede devolver error en JSON
        response.json().then(data => {
          if (Object.hasOwn(data, 'errors')) {
            statusMsg.textContent = data["errors"].map(error => error["message"]).join(", ");
          } else {
            statusMsg.textContent = 'Oops! Hubo un problema al enviar tu valoración.';
          }
          statusMsg.className = 'form-status error';
          submitBtn.disabled = false;
          submitBtn.textContent = 'Enviar Valoración';
        })
      }
    }).catch(error => {
      statusMsg.textContent = 'Oops! Ocurrió un error. Comprueba tu conexión.';
      statusMsg.className = 'form-status error';
      submitBtn.disabled = false;
      submitBtn.textContent = 'Enviar Valoración';
    });
  });
});
