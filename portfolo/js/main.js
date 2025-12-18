// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Mobile height fix for hero section
const fixHeroHeight = () => {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
};

window.addEventListener('resize', fixHeroHeight);
fixHeroHeight();

// Fetch GitHub Projects
const projectsContainer = document.getElementById('projects-container');
const githubUsername = 'momenmohsen967-alt';

const fetchProjects = async () => {
    try {
        const response = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`);
        if (!response.ok) throw new Error('Failed to fetch projects');
        const repos = await response.json();

        // If we have repos, clear the placeholders
        if (repos.length > 0) {
            projectsContainer.innerHTML = '';

            repos.forEach(repo => {
                // Skip forks if desired, or keep them. 
                // For now, we show everything top 6 updated.

                const projectCard = document.createElement('div');
                projectCard.className = 'project-card';

                // Truncate description if too long
                const description = repo.description ?
                    (repo.description.length > 100 ? repo.description.substring(0, 100) + '...' : repo.description)
                    : 'No description available.';

                projectCard.innerHTML = `
                    <div class="project-content">
                        <h3>${repo.name}</h3>
                        <p>${description}</p>
                        <div class="project-tags">
                            <span>${repo.language || 'Code'}</span>
                        </div>
                        <div class="project-links">
                            <a href="${repo.html_url}" target="_blank" class="btn-sm"><i class="fa-brands fa-github"></i> Source</a>
                            ${repo.homepage ? `<a href="${repo.homepage}" target="_blank" class="btn-sm"><i class="fa-solid fa-link"></i> Demo</a>` : ''}
                        </div>
                    </div>
                `;
                projectsContainer.appendChild(projectCard);
            });
        }
    } catch (error) {
        console.error('Error fetching projects:', error);
        // Placeholders remain visible
    }
};

// Call the function
fetchProjects();
