function cargarPagina(nombreArchivo) {
  const miIframe = document.getElementById('contenedor');

  // Animación desvanecer
  miIframe.classList.add('desvaneciendo');
  setTimeout(() => {
    miIframe.src = nombreArchivo;

    miIframe.onload = () => {
      miIframe.classList.remove('desvaneciendo');
    };
  }, 400); //duración animación
}