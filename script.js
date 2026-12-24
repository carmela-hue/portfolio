// Dark Mode Toggle
document.addEventListener('DOMContentLoaded', function() {
    const darkModeButton = document.getElementById('darkModeToggle');
    const body = document.body;

    // Load saved preference
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
        if (darkModeButton) darkModeButton.textContent = '☀️ Light Mode';
    }

    // Toggle dark mode
    if (darkModeButton) {
        darkModeButton.addEventListener('click', function() {
            body.classList.toggle('dark-mode');

            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('darkMode', 'enabled');
                darkModeButton.textContent = '☀️ Light Mode';
            } else {
                localStorage.setItem('darkMode', 'disabled');
                darkModeButton.textContent = '🌙 Dark Mode';
            }
        });
    }

    // Smooth scroll for links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

// Topic filter on the Projects page (projects.html only)
document.addEventListener('DOMContentLoaded', function() {
    const select = document.getElementById('topicFilter');
    if (!select) return;
    const cards = Array.from(document.querySelectorAll('.project-card[data-topics]'));
    const count = document.getElementById('filterCount');

    function applyFilter(topic) {
        let shown = 0;
        cards.forEach(card => {
            const match = topic === 'all' || card.dataset.topics.split(' ').includes(topic);
            card.hidden = !match;
            if (match) shown++;
        });
        // Hide a whole section when none of its cards match
        document.querySelectorAll('.projects-grid').forEach(grid => {
            const section = grid.closest('section');
            const anyVisible = Array.from(grid.querySelectorAll('.project-card')).some(c => !c.hidden);
            if (section) section.hidden = !anyVisible;
        });
        if (count) count.textContent = shown + (shown === 1 ? ' project' : ' projects');
    }

    // Allow shareable links like projects.html?topic=airtable
    const params = new URLSearchParams(window.location.search);
    const initial = params.get('topic');
    if (initial && select.querySelector('option[value="' + initial + '"]')) select.value = initial;

    select.addEventListener('change', function() {
        applyFilter(select.value);
        const url = new URL(window.location);
        if (select.value === 'all') url.searchParams.delete('topic'); else url.searchParams.set('topic', select.value);
        history.replaceState(null, '', url);
    });
    applyFilter(select.value);
});
