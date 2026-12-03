// ====== Navegación entre secciones ======
// Cualquier botón con data-target lleva a esa sección con scroll suave.
document.querySelectorAll('[data-target]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var id = btn.getAttribute('data-target');
    var destino = document.getElementById(id);
    if (destino) {
      destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ====== Sorpresa: revelar contenido ======
var revealBtn = document.getElementById('revealBtn');
var surpriseBox = document.getElementById('surpriseBox');
var surpriseReveal = document.getElementById('surpriseReveal');

if (revealBtn) {
  revealBtn.addEventListener('click', function () {
    surpriseBox.style.display = 'none';
    surpriseReveal.hidden = false;
    lanzarCorazones();
  });
}

// ====== Lluvia de pétalos de fondo ======
(function crearPetalos() {
  var contenedor = document.querySelector('.petals');
  if (!contenedor) return;
  var simbolos = ['🌸', '🌷', '❀', '✿', '💗'];
  var cantidad = 14;

  for (var i = 0; i < cantidad; i++) {
    var p = document.createElement('span');
    p.className = 'petal';
    p.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (6 + Math.random() * 8) + 's';
    p.style.animationDelay = (Math.random() * 8) + 's';
    p.style.fontSize = (14 + Math.random() * 16) + 'px';
    contenedor.appendChild(p);
  }
})();

// ====== Explosión de corazones al revelar la sorpresa ======
function lanzarCorazones() {
  var contenedor = document.querySelector('.petals');
  if (!contenedor) return;

  for (var i = 0; i < 24; i++) {
    var c = document.createElement('span');
    c.className = 'petal';
    c.textContent = '❤';
    c.style.left = (40 + Math.random() * 20) + 'vw';
    c.style.top = '40vh';
    c.style.fontSize = (18 + Math.random() * 20) + 'px';
    c.style.color = '#8c4a52';
    c.style.animationDuration = (3 + Math.random() * 3) + 's';
    c.style.animationName = 'fall';
    contenedor.appendChild(c);

    // Limpieza para no acumular elementos
    (function (el) {
      setTimeout(function () { el.remove(); }, 6000);
    })(c);
  }
}
