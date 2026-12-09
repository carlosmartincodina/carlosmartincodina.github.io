// Menú hamburguesa
const botonMenu = document.querySelector('.menu-boton');
const menu = document.getElementById('menu-principal');

if (botonMenu && menu) {
  botonMenu.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    botonMenu.setAttribute('aria-expanded', String(abierto));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) {
      menu.classList.remove('abierto');
      botonMenu.setAttribute('aria-expanded', 'false');
      botonMenu.focus();
    }
  });
}

// Modal para el reproductor
const modal = document.getElementById('modal-radio');

if (modal) {
  const titulo = document.getElementById('modal-titulo');
  const audio = modal.querySelector('audio');

  const cerrar = () => {
    audio.pause();
    modal.classList.remove('visible');
    modal.close();
  };

  document.querySelectorAll('.escuchar[data-radio]').forEach((enlace) => {
    enlace.addEventListener('click', (e) => {
      e.preventDefault();
      titulo.textContent = enlace.dataset.radio;
      modal.showModal();
      modal.classList.add('visible');
    });
  });

  document.getElementById('modal-cerrar').addEventListener('click', cerrar);
  // Clic en el fondo oscuro (fuera del contenido) cierra el modal
  modal.addEventListener('click', (e) => {if (e.target === modal) cerrar(); });
  // Escape: el navegador cierra el dialog; limpiamos clase y audio
  modal.addEventListener('close', () => {
    audio.pause();
    modal.classList.remove('visible');
  });
}

// Formulario para añadir estación
let form = document.getElementById('form-anadir');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    let nombre = document.getElementById('n');
    let url = document.getElementById('u');
    let errorNombre = document.getElementById('error-n');
    let errorUrl = document.getElementById('error-u');
    let exito = document.getElementById('exito');
    let hayError = false;

    errorNombre.textContent = '';
    errorUrl.textContent = '';
    exito.textContent = '';

    if (nombre.value.trim().length < 2) {
      errorNombre.textContent = 'Escribe el nombre de la emisora (mínimo 2 caracteres).';
      hayError = true;
    }

    if (url.value.trim() === '') {
      errorUrl.textContent = 'Escribe la URL.';
      hayError = true;
    } else if (url.value.indexOf('http://') !== 0 && url.value.indexOf('https://') !== 0) {
      errorUrl.textContent = 'La URL debe empezar por http:// o https://';
      hayError = true;
    }

    if (!hayError) {
      exito.textContent = '¡Estación solicitada correctamente!';
    }
  });
}