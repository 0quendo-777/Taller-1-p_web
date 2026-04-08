const btnGuardar = document.getElementById('btn-guardar');

btnGuardar.addEventListener('click', () => {
  const nombres   = document.getElementById('input-nombres').value.trim();
  const apellidos = document.getElementById('input-apellidos').value.trim();
  const hobbiesRaw = document.getElementById('input-hobbies').value.trim();

  // ── Nombre completo ──
  const nombreCompleto = [nombres, apellidos].filter(Boolean).join(' ') || 'Tu Nombre';
  document.getElementById('nombre-display').textContent = nombreCompleto;

  // ── Username ──
  const username = nombres
    ? '@' + nombres.split(' ')[0].toLowerCase()
    : '@usuario';
  document.getElementById('username-display').textContent = username;

  // ── Inicial en el avatar ──
  const inicial = nombreCompleto.charAt(0).toUpperCase();
  document.getElementById('avatar-display').textContent = inicial || '?';

  // ── Hobbies ──
  const hobbiesContainer = document.getElementById('hobbies-tags');
  const hobbies = hobbiesRaw
    ? hobbiesRaw.split(',').map(h => h.trim()).filter(Boolean)
    : [];

  hobbiesContainer.innerHTML = '';

  if (hobbies.length === 0) {
    hobbiesContainer.innerHTML = '<span class="tag-placeholder">Sin hobbies aún</span>';
  } else {
    hobbies.forEach((hobby, i) => {
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = hobby;
      tag.style.animationDelay = `${i * 0.05}s`;
      hobbiesContainer.appendChild(tag);
    });
  }

  // ── Contador de hobbies ──
  document.getElementById('hobby-count').textContent = hobbies.length;

  // ── Feedback en el botón ──
  btnGuardar.textContent = '✓ Guardado';
  setTimeout(() => {
    btnGuardar.textContent = 'Guardar perfil';
  }, 2000);
});