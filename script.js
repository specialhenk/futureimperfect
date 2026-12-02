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
        menuClose.focus();
    }

    function closeMenu() {
        if (drawerMenu.hidden) return;
        drawerMenu.hidden = true;
        menuOverlay.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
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

    // Vul hier je eigen Google Calendar gegevens in
    const CALENDAR_ID = '41d5175aba291557a781a64f97a5ab1319280097672d9efc7294fcb4239f4283@group.calendar.google.com'; // of 'primary' bij OAuth
    const API_KEY = 'AIzaSyAaobeLNz_pxrs91vq77gaLmJe1Q1_G05A';
    const PAGE_SIZE = 3;

    const postsListEl = document.getElementById('calendar-posts-list');
    const prevBtn = document.getElementById('posts-prev');
    const nextBtn = document.getElementById('posts-next');
    const pageInfoEl = document.getElementById('posts-page-info');

    // Houdt pageTokens per pagina bij: index 0 = null (eerste pagina), index 1 = token voor pagina 2, enz.
    const pageTokens = [null];
    let currentPageIndex = 0;

    function formatEventDate(startObj) {
        const rawDate = startObj?.dateTime || startObj?.date;
        if (!rawDate) return { display: 'Geen datum', iso: '' };

        const date = new Date(rawDate);
        const display = new Intl.DateTimeFormat('nl-NL', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        }).format(date);

        return { display, iso: rawDate };
    }

    function renderEvents(events) {
        postsListEl.innerHTML = '';

        if (!events || events.length === 0) {
            const emptyLi = document.createElement('li');
            emptyLi.textContent = 'Geen items gevonden.';
            postsListEl.appendChild(emptyLi);
            return;
        }

        events.forEach((event, index) => {
            const li = document.createElement('li');
            const { display, iso } = formatEventDate(event.start);
            const title = event.summary || '(Geen titel)';
            const linkUrl = event.htmlLink || '#posts-list';
            const thumbSeed = currentPageIndex * PAGE_SIZE + index + 1;

            const article = document.createElement('article');
            article.className = 'list-item';

            const img = document.createElement('img');
            img.src = `https://picsum.photos/64/64?random=${30 + thumbSeed}`;
            img.alt = `Thumbnail voor ${title}`;
            img.width = 64;
            img.height = 64;

            const contentDiv = document.createElement('div');

            const h3 = document.createElement('h3');
            const a = document.createElement('a');
            a.href = linkUrl;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.textContent = title;
            h3.appendChild(a);

            const time = document.createElement('time');
            if (iso) time.dateTime = iso;
            time.textContent = display;

            contentDiv.append(h3, time);
            article.append(img, contentDiv);
            li.appendChild(article);
            postsListEl.appendChild(li);
        });
    }

    async function loadCalendarPage(pageIndex) {
        const pageToken = pageTokens[pageIndex] || '';
        const encodedCalendarId = encodeURIComponent(CALENDAR_ID);

        const params = new URLSearchParams({
            key: API_KEY,
            maxResults: String(PAGE_SIZE),
            singleEvents: 'true',
            orderBy: 'startTime',
            timeMin: new Date().toISOString(), // Alleen aankomende events; verwijder indien alles gewenst is
        });

        if (pageToken) {
            params.set('pageToken', pageToken);
        }

        postsListEl.innerHTML = '<li>Items laden...</li>';
        prevBtn.disabled = true;
        nextBtn.disabled = true;

        try {
            const response = await fetch(
                `https://www.googleapis.com/calendar/v3/calendars/${encodedCalendarId}/events?${params.toString()}`
            );

            if (!response.ok) {
                throw new Error(`HTTP-fout ${response.status}`);
            }

            const data = await response.json();
            renderEvents(data.items);

            // Sla nextPageToken op voor de volgende pagina indien aanwezig
            if (data.nextPageToken) {
                pageTokens[pageIndex + 1] = data.nextPageToken;
            } else {
                pageTokens.length = pageIndex + 1;
            }

            currentPageIndex = pageIndex;
            pageInfoEl.textContent = `Pagina ${currentPageIndex + 1}`;
            prevBtn.disabled = currentPageIndex === 0;
            nextBtn.disabled = !data.nextPageToken;
        } catch (error) {
            console.error('Fout bij ophalen van Google Calendar events:', error);
            postsListEl.innerHTML = '<li>Kan agenda-items niet laden.</li>';
            prevBtn.disabled = currentPageIndex === 0;
            nextBtn.disabled = true;
        }
    }

    prevBtn.addEventListener('click', () => {
        if (currentPageIndex > 0) {
            loadCalendarPage(currentPageIndex - 1);
        }
    });

    nextBtn.addEventListener('click', () => {
        if (pageTokens[currentPageIndex + 1]) {
            loadCalendarPage(currentPageIndex + 1);
        }
    });

    // Laad direct pagina 1 bij het openen van de pagina
    loadCalendarPage(0);
});