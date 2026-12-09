// Eseguito nell'<head> PRIMA del rendering, per evitare il "flash" del tema sbagliato.
(function () {
    var root = document.documentElement;
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var saved = null;

    try {
        saved = localStorage.getItem('theme');
    } catch (error) {
    }

    root.dataset.theme = saved || (prefersDark ? 'dark' : 'light');
    root.classList.add('js');
})();
