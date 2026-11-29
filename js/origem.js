/* Identifica a origem de todo contato iniciado pelo site.
 *
 * O WhatsApp do escritorio e compartilhado com outras marcas, entao cada
 * conversa precisa chegar dizendo que veio do site da Exito e de qual pagina.
 * O mesmo vale para os formularios, que recebem origem, pagina e um assunto
 * marcado. Sem JavaScript, os links continuam funcionando com a mensagem padrao,
 * que tambem identifica o site.
 */
(function () {
  'use strict';

  var caminho = window.location.pathname;
  var naHome = caminho === '/' || caminho === '/index.html';
  var h1 = document.querySelector('h1');
  var titulo = naHome ? 'Página inicial'
    : (h1 ? h1.textContent : document.title.split('|')[0]);
  titulo = titulo.replace(/\s+/g, ' ').trim().slice(0, 90);

  // --- WhatsApp: mensagem pronta com marca e pagina de origem
  var mensagem =
    'Olá! Vim pelo site da *Êxito Advogados* (exitoadvogados.com.br).\n' +
    'Página: ' + titulo + '\n' +
    'Gostaria de um diagnóstico do meu caso.';

  document.querySelectorAll('a[href*="wa.me/"]').forEach(function (a) {
    try {
      var url = new URL(a.href);
      url.searchParams.set('text', mensagem);
      a.href = url.toString();
    } catch (e) { /* link malformado: mantem o original */ }
  });

  // --- Formularios: origem, pagina e assunto identificados
  document.querySelectorAll('form[action*="formsubmit.co"]').forEach(function (form) {
    var campo = function (nome, valor) {
      var el = form.querySelector('input[name="' + nome + '"]');
      if (!el) {
        el = document.createElement('input');
        el.type = 'hidden';
        el.name = nome;
        form.insertBefore(el, form.firstChild);
      }
      el.value = valor;
    };
    campo('origem', 'Site Êxito Advogados');
    campo('pagina', titulo + ' — ' + window.location.href);
    campo('_subject', '[Site Êxito Advogados] Novo contato — ' + titulo);
  });
})();
