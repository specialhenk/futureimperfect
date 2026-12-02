document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const menuClose = document.getElementById('menu-close');
    const drawerMenu = document.getElementById('drawer-menu');
    const menuOverlay = document.getElementById('menu-overlay');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    function openMenu() {
        drawerMenu.hidden = false;
        menuOverlay.hidden = false;
        menuToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden'; // Voorkom scrollen op de achtergrond
        menuClose.focus();
    }

    function closeMenu() {
        if (drawerMenu.hidden) return;
        drawerMenu.hidden = true;
        menuOverlay.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        menuToggle.focus();
    }

    // Openen via menuknop
    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        if (isExpanded) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Sluiten via sluitknop
    menuClose.addEventListener('click', closeMenu);

    // Sluiten via klik op overlay
    menuOverlay.addEventListener('click', closeMenu);

    // Sluiten bij klikken op een anchor-link in het menu
    drawerLinks.forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    // Sluiten via Escape-toets
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu();
        }
    });
});