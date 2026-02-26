document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenu = document.querySelector('.close-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');

    if (menuToggle && mobileMenu && closeMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });

        const closeMobileMenu = () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        };

        closeMenu.addEventListener('click', closeMobileMenu);
        mobileLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }

    // 2. Navbar Scrolling Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Scroll Reveal Animation using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));

    // 4. Fetch GitHub Repositories Dynamically
    const githubUsername = 'appy0304';
    const reposContainer = document.getElementById('github-repos');

    if (reposContainer) {
        fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                reposContainer.innerHTML = ''; // Clear loader

                // Exclude forks and filter if necessary, we just show top 6 updated
                const repos = data.filter(repo => !repo.fork).slice(0, 6);

                if (repos.length === 0) {
                    reposContainer.innerHTML = '<p style="text-align: center; grid-column: 1/-1; color: var(--text-muted);">No public repositories found right now.</p>';
                    return;
                }

                repos.forEach(repo => {
                    const el = document.createElement('div');
                    el.className = 'repo-card glass-card reveal';

                    const tech = repo.language ? `<span><i class="fas fa-circle" style="font-size: 0.6rem; color: var(--secondary);"></i> ${repo.language}</span>` : '';

                    el.innerHTML = `
                        <h4>
                            <i class="far fa-folder" style="color: var(--primary);"></i>
                            <a href="${repo.html_url}" target="_blank">${repo.name}</a>
                        </h4>
                        <p class="repo-desc">${repo.description || 'No description provided.'}</p>
                        <div class="repo-stats">
                            ${tech}
                            <span><i class="far fa-star"></i> ${repo.stargazers_count}</span>
                            <span><i class="fas fa-code-branch"></i> ${repo.forks_count}</span>
                        </div>
                    `;
                    reposContainer.appendChild(el);
                    // trigger observer for dynamically added elements
                    revealOnScroll.observe(el);
                });
            })
            .catch(error => {
                console.error('Error fetching GitHub repos:', error);
                reposContainer.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; color: var(--accent);">
                        <p>Unable to load GitHub repositories at the moment.</p>
                    </div>`;
            });
    }

    // 5. Typing Effect for Subtitle (Optional enhancement)
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        const words = ['Machine Learning.', 'Full Stack Dev.', 'Data Science.', 'Python.', 'Innovation.'];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentWord = words[wordIndex];

            if (isDeleting) {
                typingText.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingText.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = 2000; // Pause at end of word
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500; // Pause before new word
            }

            setTimeout(type, typeSpeed);
        }

        // Start typing effect after a short delay
        setTimeout(type, 1000);
    }
});
