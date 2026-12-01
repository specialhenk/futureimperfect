/*
	Future Imperfect by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
	Vanilla JavaScript version (jQuery-free)
*/

(function () {
	'use strict';

	const body = document.body;
	const wrapper = document.getElementById('wrapper');
	const menu = document.getElementById('menu');
	const searchItem = document.querySelector('#header .main ul li.search');
	const searchForm = searchItem ? searchItem.querySelector('form') : null;
	const searchInput = searchForm ? searchForm.querySelector('input[type="text"]') : null;
	const searchToggle = searchItem ? searchItem.querySelector('a') : null;
	const menuToggle = document.querySelector('#header .main ul li.menu > a');
	const intro = document.getElementById('intro');

	// Play initial animations on page load.
	window.addEventListener('load', function () {
		window.setTimeout(function () {
			body.classList.remove('is-preload');
		}, 100);
	});

	// Menu helpers.
	function openMenu() {
		if (!menu) return;
		body.classList.add('is-menu-visible');
	}

	function closeMenu() {
		if (!menu) return;
		body.classList.remove('is-menu-visible');
	}

	function toggleMenu(event) {
		if (event) {
			event.preventDefault();
			event.stopPropagation();
		}
		if (body.classList.contains('is-menu-visible')) {
			closeMenu();
		} else {
			openMenu();
		}
	}

	if (menuToggle) {
		menuToggle.addEventListener('click', toggleMenu);
	}

	if (menu) {
		menu.addEventListener('click', function (event) {
			event.stopPropagation();
		});

		menu.querySelectorAll('a').forEach(function (link) {
			link.addEventListener('click', function (event) {
				const href = link.getAttribute('href');
				if (!href || href === '#' || href === '#menu') {
					event.preventDefault();
					closeMenu();
					return;
				}
				event.preventDefault();
				closeMenu();
				window.setTimeout(function () {
					window.location.href = href;
				}, 350);
			});
		});
	}

	// Close menu when clicking outside or pressing Escape.
	document.addEventListener('click', function () {
		closeMenu();
	});

	if (wrapper) {
		wrapper.addEventListener('click', function () {
			closeMenu();
		});
	}

	document.addEventListener('keydown', function (event) {
		if (event.key === 'Escape' || event.keyCode === 27) {
			closeMenu();
			if (searchForm && searchForm.classList.contains('visible')) {
				searchForm.classList.remove('visible');
			}
		}
	});

	// Search toggle (mobile / small screens).
	if (searchToggle && searchForm) {
		searchToggle.addEventListener('click', function (event) {
			event.preventDefault();
			event.stopPropagation();

			if (!searchForm.classList.contains('visible')) {
				searchForm.classList.add('visible');
				if (searchInput) {
					searchInput.focus();
				}
			} else {
				searchForm.classList.remove('visible');
			}
		});

		searchForm.addEventListener('click', function (event) {
			event.stopPropagation();
		});
	}

	// Move #intro between #sidebar and #main on medium/small viewports (<= 1280px).
	function syncIntroPosition() {
		if (!intro) return;
		const main = document.getElementById('main');
		const sidebar = document.getElementById('sidebar');
		if (!main || !sidebar) return;

		if (window.innerWidth <= 1280) {
			if (intro.parentElement !== main) {
				main.insertBefore(intro, main.firstChild);
			}
		} else {
			if (intro.parentElement !== sidebar) {
				sidebar.insertBefore(intro, sidebar.firstChild);
			}
		}
	}

	syncIntroPosition();
	window.addEventListener('resize', syncIntroPosition);
})();