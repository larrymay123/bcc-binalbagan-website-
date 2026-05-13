// Navigation link click event
const navLinks = document.querySelectorAll('.nav-link');
const contentPages = document.querySelectorAll('.content-page');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        // Remove active class from all links and pages
        navLinks.forEach(link => link.classList.remove('active'));
        contentPages.forEach(page => page.classList.remove('active'));

        // Add active class to clicked link
        this.classList.add('active');

        // Show corresponding content
        const pageToShow = this.getAttribute('data-page');
        document.getElementById(pageToShow + '-content').classList.add('active');
    });
});

// Show extra updates when button is clicked
const moreBtn = document.getElementById('moreBtn');
const extraUpdates = document.getElementById('extraUpdates');

if (moreBtn) {
    moreBtn.addEventListener('click', function() {
        if (extraUpdates.style.display === 'block') {
            extraUpdates.style.display = 'none';
            moreBtn.textContent = 'See More Updates';
        } else {
            extraUpdates.style.display = 'block';
            moreBtn.textContent = 'Show Less';
        }
    });
}