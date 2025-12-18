const API_URL = 'http://localhost:3000';

document.addEventListener('DOMContentLoaded', () => {
    fetchMovies();
    fetchDirectorsForSelect();

    // Form Listener
    document.getElementById('form-movie').addEventListener('submit', handleAddMovie);
});

async function fetchMovies() {
    const grid = document.getElementById('movies-grid');
    grid.innerHTML = '<p class="loading">Loading library...</p>';

    try {
        const response = await fetch(`${API_URL}/movies`);
        const movies = await response.json();

        grid.innerHTML = '';
        if (movies.length === 0) {
            grid.innerHTML = '<p>No movies found. Add one!</p>';
            return;
        }

        movies.forEach(movie => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3>${movie.title}</h3>
                <div class="director">Dir. ${movie.director_id ? movie.director_id.name : 'Unknown'}</div>
                <div class="meta">
                    <span>${new Date(movie.release_date).getFullYear() || 'N/A'}</span>
                    <span>${movie.genre || 'Unclassified'}</span>
                </div>
                <p>${movie.summary || 'No summary available.'}</p>
            `;
            grid.appendChild(card);
        });
    } catch (err) {
        console.error(err);
        grid.innerHTML = '<p class="error">Failed to load movies.</p>';
    }
}

async function fetchDirectorsForSelect() {
    try {
        const response = await fetch(`${API_URL}/directors`);
        const directors = await response.json();
        const select = document.getElementById('director-select');

        directors.forEach(d => {
            const option = document.createElement('option');
            option.value = d._id;
            option.textContent = d.name;
            select.appendChild(option);
        });
    } catch (err) {
        console.error("Could not load directors", err);
    }
}

function openModal(type) {
    document.getElementById(`modal-${type}`).style.display = 'block';
}

function closeModal(type) {
    document.getElementById(`modal-${type}`).style.display = 'none';
}

async function handleAddMovie(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
        const response = await fetch(`${API_URL}/movies`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            closeModal('movie');
            fetchMovies(); // Reload grid
            e.target.reset();
        } else {
            const err = await response.json();
            alert(`Error: ${err.message}`);
        }
    } catch (err) {
        alert('Network error');
    }
}

// Close modal if clicked outside
window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}
