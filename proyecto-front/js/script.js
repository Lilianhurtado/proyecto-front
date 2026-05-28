const botonSubir = document.getElementById('botonSubir');

if (botonSubir) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      botonSubir.classList.add('visible');
    } else {
      botonSubir.classList.remove('visible');
    }
  });

  botonSubir.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


const formulario = document.getElementById('formularioContacto');
const mensajeFormulario = document.getElementById('mensajeFormulario');

if (formulario && mensajeFormulario) {
  formulario.addEventListener('submit', (event) => {
    event.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const asunto = document.getElementById('asunto').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    mensajeFormulario.className = 'formulario__mensaje';

    if (!nombre || !correo || !telefono || !asunto || !mensaje) {
      mensajeFormulario.textContent = 'Por favor, completa todos los campos obligatorios.';
      mensajeFormulario.classList.add('error');
      return;
    }

    if (!expresionCorreo.test(correo)) {
      mensajeFormulario.textContent = 'Ingresa un correo electrónico válido.';
      mensajeFormulario.classList.add('error');
      return;
    }

    if (telefono.length < 8) {
      mensajeFormulario.textContent = 'Ingresa un número telefónico válido.';
      mensajeFormulario.classList.add('error');
      return;
    }

    mensajeFormulario.textContent = 'Formulario enviado correctamente.';
    mensajeFormulario.classList.add('ok');
    formulario.reset();
  });
}


(function() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initModal);
  } else {
    initModal();
  }

  function initModal() {
    const modal = document.getElementById('modalPublicidad');
    const cerrarModal = document.getElementById('cerrarModal');

    if (!modal || !cerrarModal) return;

    setTimeout(() => {
      modal.classList.add('visible');
    }, 5000);

    cerrarModal.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      modal.classList.remove('visible');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('visible');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('visible')) {
        modal.classList.remove('visible');
      }
    });
  }
})();
