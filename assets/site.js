// 紹介ページのコピー用ボタン。外部への送信は行わず、同じサイト内の指示文だけを読み込む。
(function () {
  'use strict';

  var texts = {
    link: (document.getElementById('link-text') || {}).textContent || '',
    short: (document.getElementById('short-text') || {}).textContent || '',
    full: ''
  };

  // 完全版は、押した瞬間にコピーできるよう先に読み込んでおく
  fetch('prompts/full.md', { credentials: 'omit' })
    .then(function (res) { return res.ok ? res.text() : ''; })
    .then(function (text) { texts.full = text; })
    .catch(function () { texts.full = ''; });

  function legacyCopy(text) {
    try {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(area);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function show(button, message) {
    if (!button.dataset.label) button.dataset.label = button.textContent;
    button.textContent = message;
    clearTimeout(button._timer);
    button._timer = setTimeout(function () {
      button.textContent = button.dataset.label;
    }, 2500);
  }

  function copy(button) {
    var text = texts[button.dataset.copy];
    var fail = function () { show(button, button.dataset.fail || 'コピーできませんでした'); };
    var done = function () { show(button, 'コピーしました'); };
    if (!text) { fail(); return; }
    var fallback = function () { if (legacyCopy(text)) done(); else fail(); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  var buttons = document.querySelectorAll('button[data-copy]');
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].setAttribute('aria-live', 'polite');
    buttons[i].addEventListener('click', function (event) { copy(event.currentTarget); });
  }
})();
