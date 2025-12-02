document.addEventListener('DOMContentLoaded', () => {
    const rankingList = document.getElementById('ranking-list');
    const buttons = document.querySelectorAll('.console-btn');

    // Default to Famicom
    renderGames('famicom');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            buttons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const consoleType = button.getAttribute('data-console');
            renderGames(consoleType);
        });
    });

    function renderGames(consoleType) {
        const games = gamesData[consoleType];
        rankingList.innerHTML = '';

        // Add fade-in animation
        rankingList.style.opacity = 0;

        setTimeout(() => {
            games.forEach(game => {
                const card = document.createElement('div');
                card.className = 'game-card';

                const rankClass = game.rank <= 3 ? `rank-${game.rank}` : '';

                card.innerHTML = `
                    <div class="rank-badge ${rankClass}">${game.rank}</div>
                    <img src="${game.image}" alt="${game.title}" class="card-image">
                    <div class="card-content">
                        <h3 class="game-title">${game.title}</h3>
                        <span class="price-tag">¥${game.price.toLocaleString()}~</span>
                        <p class="game-description">${game.description}</p>
                    </div>
                `;

                rankingList.appendChild(card);
            });
            rankingList.style.opacity = 1;
            rankingList.style.transition = 'opacity 0.5s ease';
        }, 200);
    }
});
