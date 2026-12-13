(function () {
    'use strict';
    var KEY = 'avs_aviso_cookies';
    var UN_ANIO = 365 * 24 * 60 * 60 * 1000;

    try {
        var visto = Number(localStorage.getItem(KEY));
        if (visto && Date.now() - visto < UN_ANIO) return;
    } catch (e) { /* sin almacenamiento: se muestra el aviso */ }

    var style = document.createElement('style');
    style.textContent =
        '.avs-cookies{position:fixed;left:20px;bottom:20px;max-width:440px;z-index:1200;background:#0B2447;color:#fff;' +
        'border-top:4px solid #FF7A00;border-radius:8px;padding:18px 20px;box-shadow:0 6px 24px rgba(0,0,0,.3);font-size:.92rem;line-height:1.5}' +
        '.avs-cookies a{color:#fff;text-decoration:underline}' +
        '.avs-cookies button{display:block;margin-top:12px;background:#FF7A00;color:#fff;border:0;border-radius:5px;padding:9px 22px;font-weight:700;cursor:pointer}' +
        '@media(max-width:768px){.avs-cookies{left:10px;right:10px;max-width:none;bottom:calc(78px + env(safe-area-inset-bottom))}}';
    document.head.appendChild(style);

    var box = document.createElement('div');
    box.className = 'avs-cookies';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Aviso de cookies');
    box.innerHTML =
        'Este sitio usa únicamente cookies necesarias para su funcionamiento y seguridad. ' +
        'Consulte nuestra <a href="politicas.html#cookies">Política de Cookies</a>.' +
        '<button type="button">Entendido</button>';

    box.querySelector('button').addEventListener('click', function () {
        try { localStorage.setItem(KEY, String(Date.now())); } catch (e) { }
        box.remove();
    });
    document.body.appendChild(box);
})();
