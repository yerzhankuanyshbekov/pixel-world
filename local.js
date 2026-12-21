// ===== Пиксельный мир — настоящие имена учителей только на этом компьютере =====
// Файл с именами лежит вне папки публикации (../local-only) и подключается только при запуске на localhost.
'use strict';
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) { const s = document.createElement('script'); s.src = '../local-only/teachers-local.js'; s.onerror = () => s.remove(); document.head.appendChild(s); }
