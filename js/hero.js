/* Hero da home: legenda das situações, altura descontando o cabeçalho e trava das animações. */
(function () {
  var root = document.documentElement;
  var hero = document.querySelector('.hx');
  if (!hero) return;

  // O cabeçalho é sticky: o hero ocupa o resto da tela.
  var topbar = document.querySelector('.topbar');
  function medir() { if (topbar) root.style.setProperty('--hx-top', topbar.offsetHeight + 'px'); }
  medir();
  window.addEventListener('resize', medir);

  // As entradas começam juntas; se alguma não rodar (aba em segundo plano, GPU desligada),
  // depois de 3,2 s tudo assume o estado final.
  root.classList.add('hx-go');
  setTimeout(function () { root.classList.add('hx-settled'); }, 3200);

  // Legenda: mostra para onde cada situação leva.
  var hint = hero.querySelector('.hx-hint');
  if (!hint) return;
  var base = hint.textContent;
  function mostrar(a) {
    hint.textContent = '→ ';
    var b = document.createElement('b');
    b.textContent = a.getAttribute('data-dest');
    hint.appendChild(b);
    hint.appendChild(document.createTextNode(' · ' + a.getAttribute('data-area')));
  }
  function voltar() { hint.textContent = base; }
  hero.querySelectorAll('.hx-chip').forEach(function (a) {
    a.addEventListener('mouseenter', function () { mostrar(a); });
    a.addEventListener('focus', function () { mostrar(a); });
    a.addEventListener('mouseleave', voltar);
    a.addEventListener('blur', voltar);
  });
})();
