// 校內網路／VPN 提醒 modal：點擊任何 [data-campus-url] 元素即跳出。
// 依據電算中心公告（xms+ 知識管理平台資安管制）：CC.ai、小軟糖等僅限校內網路或本校 VPN 使用。
(function () {
  var ANNOUNCE_URL = 'https://www.nccu.edu.tw/p/406-1000-24720,r206.php?Lang=zh-tw';
  var VPN_URL = 'https://net.nccu.edu.tw/nccuvpn/';

  var css = '.campus-overlay{position:fixed;inset:0;background:rgba(15,23,42,.6);display:none;align-items:center;justify-content:center;padding:16px;z-index:9999}.campus-overlay.open{display:flex}.campus-modal{background:#fff;color:#111827;max-width:480px;width:100%;max-height:90vh;overflow:auto;border:3px solid #1e3a8a;box-shadow:6px 6px 0 rgba(0,0,0,.35);padding:22px;font-family:inherit;line-height:1.6;text-align:left}.campus-modal h3{margin:0 0 10px;font-size:20px;color:#111827}.campus-modal .campus-warn{background:#eff6ff;border-left:5px solid #1e3a8a;padding:10px 12px;font-weight:700;margin:10px 0}.campus-modal ul{margin:8px 0 0;padding-left:20px;font-size:14px}.campus-links{display:flex;gap:8px 18px;flex-wrap:wrap;margin-top:12px;font-size:14px;font-weight:700}.campus-links a{color:#1e3a8a;text-decoration:underline}.campus-actions{display:flex;gap:10px;justify-content:flex-end;margin-top:16px;flex-wrap:wrap}.campus-actions a,.campus-actions button{font:inherit;font-weight:900;padding:10px 16px;border:3px solid #1e3a8a;cursor:pointer;text-decoration:none;color:#111827;background:#fff}.campus-actions .campus-go{background:#facc15}.campus-actions :focus-visible,.campus-links a:focus-visible{outline:3px solid #2563eb;outline-offset:2px}button.launch{width:100%;cursor:pointer;font-family:inherit}';
  var style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

  var ov = document.createElement('div');
  ov.className = 'campus-overlay';
  ov.innerHTML =
    '<div class="campus-modal" role="dialog" aria-modal="true" aria-labelledby="campusT">' +
    '<h3 id="campusT">寫在出發前</h3>' +
    '<div class="campus-warn">此小幫手需在 <strong>校內網路</strong> 才能使用；人在校外時，請先連線本校 <strong>VPN</strong>。</div>' +
    '<ul>' +
    '<li>本校教職員工生於校外：請先連線 VPN，再開啟小幫手。</li>' +
    '<li>一般校外訪客：管制期間暫時無法使用。</li>' +
    '<li>沒連 VPN 時，可能出現無法連線或連線逾時。</li>' +
    '</ul>' +
    '<div class="campus-links">' +
    '<a href="' + VPN_URL + '" target="_blank" rel="noopener">🔐 VPN 使用說明</a>' +
    '<a href="' + ANNOUNCE_URL + '" target="_blank" rel="noopener">📢 電算中心公告</a>' +
    '</div>' +
    '<div class="campus-actions"><button type="button" class="campus-cancel">取消</button>' +
    '<a class="campus-go" href="#" target="_blank" rel="noopener">了解，出發！</a></div>' +
    '</div>';
  var go = ov.querySelector('.campus-go');
  var cancel = ov.querySelector('.campus-cancel');
  var opener = null;
  var botName = '';

  function close() {
    ov.classList.remove('open');
    if (opener && opener.focus) opener.focus();
    opener = null;
  }
  ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
  cancel.addEventListener('click', close);
  go.addEventListener('click', function () {
    // 沿用卡片 Launch 的 GA 事件，避免這兩支確吧的點擊從統計裡消失
    if (typeof gtag === 'function') {
      gtag('event', 'launch_click', { chatbot_name: botName || '未知', destination_url: go.href });
    }
    close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && ov.classList.contains('open')) close();
    // 簡易 focus trap：Tab 只在視窗內的可聚焦元素循環
    if (e.key === 'Tab' && ov.classList.contains('open')) {
      var f = ov.querySelectorAll('a[href],button');
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  function mount() { document.body.appendChild(ov); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-campus-url]');
    if (!t) return;
    e.preventDefault();
    opener = t;
    botName = t.getAttribute('data-campus-name') || '';
    go.href = t.getAttribute('data-campus-url');
    ov.classList.add('open');
    go.focus();
  });
})();
