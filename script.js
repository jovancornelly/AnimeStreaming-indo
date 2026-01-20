// Login Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Login form handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Simple validation (demo only)
            if (username === 'admin' && password === '12345') {
                // Store login state in localStorage
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', username);
                
                // Redirect to dashboard
                window.location.href = 'dashboard.html';
            } else {
                alert('Login gagal! Username: admin, Password: 12345');
            }
        });
    }
    
    // Check login state on dashboard
    if (window.location.pathname.includes('dashboard.html')) {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        const username = localStorage.getItem('username');
        
        if (isLoggedIn !== 'true') {
            window.location.href = 'index.html';
        }
        
        // Display username
        const usernameDisplay = document.getElementById('usernameDisplay');
        if (usernameDisplay && username) {
            usernameDisplay.textContent = username;
        }
    }
    
    // Logout functionality
    const logoutLinks = document.querySelectorAll('a[href="logout.html"]');
    logoutLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('username');
            window.location.href = 'logout.html';
        });
    });
});

// Video player functionality
function playAnime(title) {
    const modal = document.getElementById('videoModal');
    const modalTitle = document.getElementById('modalTitle');
    
    if (modal && modalTitle) {
        modalTitle.textContent = `Playing: ${title}`;
        modal.style.display = 'flex';
        
        // Add to recently watched
        const watched = JSON.parse(localStorage.getItem('watchedAnime') || '[]');
        if (!watched.includes(title)) {
            watched.push(title);
            localStorage.setItem('watchedAnime', JSON.stringify(watched));
        }
    }
}

function closeModal() {
    const modal = document.getElementById('videoModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('videoModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Search functionality
const searchInput = document.querySelector('.search-bar input');
if (searchInput) {
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const animeCards = document.querySelectorAll('.anime-card');
        
        animeCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const genre = card.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || genre.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}