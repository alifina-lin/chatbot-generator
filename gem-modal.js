// Gem 小幫手開啟前提醒 modal：點擊任何 [data-gem-url] 元素即跳出。
(function () {
  var css = '.gem-overlay{position:fixed;inset:0;background:rgba(15,23,42,.6);display:none;align-items:center;justify-content:center;padding:16px;z-index:9999}.gem-overlay.open{display:flex}.gem-modal{background:#fff;color:#111827;max-width:480px;width:100%;max-height:90vh;overflow:auto;border:3px solid #1e3a8a;box-shadow:6px 6px 0 rgba(0,0,0,.35);padding:22px;font-family:inherit;line-height:1.6;text-align:left}.gem-modal h3{margin:0 0 10px;font-size:20px;color:#111827}.gem-modal .gem-warn{background:#eff6ff;border-left:5px solid #1e3a8a;padding:10px 12px;font-weight:700;margin:10px 0}.gem-actions{display:flex;gap:10px;justify-content:flex-end;margin-top:16px;flex-wrap:wrap}.gem-actions a,.gem-actions button{font:inherit;font-weight:900;padding:10px 16px;border:3px solid #1e3a8a;cursor:pointer;text-decoration:none;color:#111827;background:#fff}.gem-actions .gem-go{background:#facc15}.gem-fine{font-size:11px;color:#64748b;margin-top:14px;line-height:1.6;border-top:1px solid #e2e8f0;padding-top:8px}.gem-fine.gem-reason{border-top:0;margin-top:8px;padding-top:0}.gem-fine.gem-reason a{color:inherit;text-decoration:underline}button.launch{width:100%;cursor:pointer;font-family:inherit}';
  var style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

  var ov = document.createElement('div');
  ov.className = 'gem-overlay';
  ov.innerHTML =
    '<div class="gem-modal" role="dialog" aria-modal="true" aria-labelledby="gemT">' +
    '<h3 id="gemT">寫在出發前</h3>' +
    '<div class="gem-warn">此小幫手需使用 <strong>@g.nccu.edu.tw</strong> 帳號登入 Google 才能使用。</div>' +
    '<div class="gem-actions"><button type="button" class="gem-cancel">取消</button>' +
    '<a class="gem-go" href="#" target="_blank" rel="noopener">了解，出發！</a></div>' +
    '<div class="gem-fine">打不開也別擔心，通常換個方式就好：<br>・看看右上角頭像，若不是政大帳號，點一下切換過去<br>・或開一個無痕視窗，只登入政大帳號再試一次<br>・還是不行的話，歡迎洽電算中心，我們幫你看看</div>' +
    '<div class="gem-fine gem-reason"><a href="https://support.google.com/gemini/answer/18560919?hl=zh-Hant#zippy=%2Cgem-%E4%BD%95%E6%99%82%E6%9C%83%E5%81%9C%E7%94%A8" target="_blank" rel="noopener">Google 於 11/17 下架 Gem 功能，教育版帳號仍可使用至 2027 年 6 月。</a></div>' +
    '</div>';
  var go = ov.querySelector('.gem-go');
  function close() { ov.classList.remove('open'); }
  ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
  ov.querySelector('.gem-cancel').addEventListener('click', close);
  go.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  function mount() { document.body.appendChild(ov); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-gem-url]');
    if (!t) return;
    e.preventDefault();
    go.href = t.getAttribute('data-gem-url');
    ov.classList.add('open');
  });
})();
