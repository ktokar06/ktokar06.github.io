document.addEventListener('DOMContentLoaded', () => {
    const b = document.querySelector('.mobile-menu-toggle'),
        p = document.querySelector('.mobile-menu-panel');
    if (!b || !p) return;
    const mobile = window.matchMedia('(max-width: 800px)');
    const setOpen = (open) => {
        const english = document.documentElement.lang === 'en';
        b.setAttribute('aria-expanded', String(open));
        b.setAttribute('aria-label', english ? (open ? 'Close menu' : 'Open menu') : (open ? 'Закрыть меню' : 'Открыть меню'));
        p.classList.toggle('is-open', open);
        p.inert = !open;
    };
    p.id = 'mobile-menu';
    b.setAttribute('aria-controls', p.id);
    setOpen(false);
    b.addEventListener('click', () => setOpen(b.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && b.getAttribute('aria-expanded') === 'true') {
            setOpen(false);
            b.focus();
        }
    });
    mobile.addEventListener('change', () => setOpen(false));
    p.querySelectorAll('a').forEach((a) =>
        a.addEventListener('click', () => {
            setOpen(false);
        }),
    );
});
