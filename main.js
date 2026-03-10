// Search and Filter Logic
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const clearBtn = document.getElementById('clearBtn');
    const cards = document.querySelectorAll('.card');

    const filterDestinations = () => {
        const query = searchInput.value.toLowerCase().trim();
        
        cards.forEach(card => {
            const title = card.querySelector('.card-title').textContent.toLowerCase();
            const category = card.querySelector('.card-category').textContent.toLowerCase();
            const description = card.querySelector('.card-description').textContent.toLowerCase();

            if (title.includes(query) || category.includes(query) || description.includes(query)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });

        // Smooth scroll to recommendations if filtering
        if (query) {
            document.getElementById('recommendations').scrollIntoView({ behavior: 'smooth' });
        }
    };

    const clearFilters = () => {
        searchInput.value = '';
        cards.forEach(card => {
            card.style.display = 'block';
        });
    };

    searchBtn?.addEventListener('click', filterDestinations);
    clearBtn?.addEventListener('click', clearFilters);
    
    searchInput?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            filterDestinations();
        }
    });
});
