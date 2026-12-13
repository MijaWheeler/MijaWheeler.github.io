document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            mobileNav.classList.toggle('active');
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (menuToggle && mobileNav && !event.target.closest('nav')) {
            menuToggle.classList.remove('active');
            mobileNav.classList.remove('active');
        }
    });

    const essayCards = Array.from(document.querySelectorAll('.essay-card'));
    const essaySearch = document.getElementById('essay-search');

    if (essayCards.length && essaySearch) {
        const tagFilter = document.getElementById('essay-tag-filter');
        const writtenFilter = document.getElementById('essay-written-filter');
        const projectFilter = document.getElementById('essay-project-filter');
        const resultCount = document.getElementById('essay-result-count');

        function filterEssays() {
            const searchText = essaySearch.value.trim().toLowerCase();
            const selectedTag = tagFilter.value.toLowerCase();
            const selectedWritten = writtenFilter.value;
            const selectedProject = projectFilter.value;
            let visibleCount = 0;

            essayCards.forEach(function(card) {
                const cardTags = card.dataset.tags.split('|');
                const matchesSearch = !searchText ||
                    card.dataset.title.includes(searchText) ||
                    card.dataset.excerpt.includes(searchText);
                const matchesTag = !selectedTag || cardTags.includes(selectedTag);
                const matchesWritten = !selectedWritten || card.dataset.written === selectedWritten;
                const matchesProject = !selectedProject || card.dataset.project === selectedProject;
                const visible = matchesSearch && matchesTag && matchesWritten && matchesProject;

                card.hidden = !visible;
                if (visible) {
                    visibleCount += 1;
                }
            });

            resultCount.textContent = visibleCount + (visibleCount === 1 ? ' essay' : ' essays');
        }

        [essaySearch, tagFilter, writtenFilter, projectFilter].forEach(function(control) {
            control.addEventListener(control === essaySearch ? 'input' : 'change', filterEssays);
        });

        filterEssays();
    }
});
