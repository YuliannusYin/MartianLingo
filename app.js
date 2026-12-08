/* 界面交互：档位切换、实时转换、换一批、复制 */
(function () {
  var inputEl = document.getElementById('input');
  var outputEl = document.getElementById('output');
  var rerollBtn = document.getElementById('reroll');
  var copyBtn = document.getElementById('copy');
  var levelBtns = document.querySelectorAll('.level');

  var currentLevel = 'standard';

  function render() {
    var text = inputEl.value;
    if (!text) {
      outputEl.textContent = '火星文会出现在这里';
      outputEl.classList.add('is-empty');
      return;
    }
    outputEl.classList.remove('is-empty');
    outputEl.textContent = convert(text, currentLevel);
  }

  levelBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentLevel = btn.dataset.level;
      levelBtns.forEach(function (b) {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      render();
    });
  });

  inputEl.addEventListener('input', render);

  rerollBtn.addEventListener('click', render);

  copyBtn.addEventListener('click', function () {
    var text = inputEl.value ? outputEl.textContent : '';
    if (!text) return;
    copyText(text);
  });

  function copyText(text) {
    function done() {
      copyBtn.textContent = '已复制';
      copyBtn.classList.add('copied');
      setTimeout(function () {
        copyBtn.textContent = '复制';
        copyBtn.classList.remove('copied');
      }, 1200);
    }
    function legacy() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, legacy);
    } else {
      legacy();
    }
  }
})();
