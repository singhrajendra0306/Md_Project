/**
 * ---------------------------------------------------------------------------
 *  Cookie notice – the <div id="cookieNotice"> at the end of index.html
 *  (Laravel: resources/views/portal/partials/cookie-notice.blade.php)
 * ---------------------------------------------------------------------------
 *  Shows the notice until the visitor clicks OK, then hides it for 1 year
 *  in this browser. Text follows the language chosen in the top bar
 *  (English / मराठी / हिंदी). Independent of portal.js on purpose.
 * ---------------------------------------------------------------------------
 */
(function () {
    'use strict';

    var box = document.getElementById('cookieNotice');
    if (!box) return;

    var KEY = 'portal_cookie_ok';
    var ONE_YEAR = 365 * 24 * 60 * 60 * 1000;

    function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
    function write(key, val) { try { localStorage.setItem(key, val); } catch (e) { /* private mode */ } }

    var accepted = Number(read(KEY) || 0);
    if (accepted && Date.now() - accepted < ONE_YEAR) return;

    function render() {
        var lang = read('mdc_lang') || 'en';
        if (['en', 'mr', 'hi'].indexOf(lang) < 0) lang = 'en';
        document.getElementById('cookieNoticeText').textContent = box.getAttribute('data-' + lang);
        document.getElementById('cookieNoticeOk').textContent = box.getAttribute('data-ok-' + lang);
    }

    render();
    box.hidden = false;

    document.getElementById('cookieNoticeOk').addEventListener('click', function () {
        write(KEY, String(Date.now()));
        box.hidden = true;
    });

    // Language buttons in the top bar: update the notice text too
    document.addEventListener('click', function (e) {
        if (e.target.closest('#lang [data-l]')) setTimeout(render, 0);
    });
})();
