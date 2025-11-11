// Theme Toggle JavaScript
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;

    // Check for saved theme in localStorage
    const savedTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    updateIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateIcon(newTheme);
        updateLogoTheme(newTheme)
    });

    function updateLogoTheme(theme) {
        const logo = document.querySelector('.navbar-brand img');
        theme === 'dark' ? logo.src = 'tokenlogodark.png' : logo.src = 'tokenlogolight.png';
    }

    function updateIcon(theme) {
        const icon = themeToggle.querySelector('i');
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
});

// Pie Chart - Token Distribution
const tokenDistributionCtx = document.getElementById('tokenDistributionChart').getContext('2d');
new Chart(tokenDistributionCtx, {
    type: 'pie',
    data: {
        labels: ['Liquidity', 'Team', 'Marketing', 'Airdrops', 'Partnership', 'Vesting (2 years)', 'Burn Mechanism'],
        datasets: [{
            data: [40, 10, 5, 5, 20,10,10],
            backgroundColor: [
                '#1F77B4',
                '#9467BD',
                '#FF7F0E',
                '#2CA02C',
                '#17BECF',
                '#FFD700',
                '#D62728'
            ],
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    color: '#777'
                }
            }
        }
    }

});

// Bar Chart - Token Utility Breakdown
const tokenUtilityCtx = document.getElementById('tokenUtilityChart').getContext('2d');
new Chart(tokenUtilityCtx, {
    type: 'bar',
    data: {
        labels: ['Staking', 'Governance', 'Payments', 'dApps Access'],
        datasets: [{
            label: 'Token Utility (%)',
            data: [30, 25, 25, 20],
            backgroundColor: '#007bff'
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: true
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
                ticks: {
                    color: '#777'
                }
            },
            x: {
                ticks: {
                    color: '#777'
                }
            }
        }
    }
});

function copyWalletAddress() {
    const address = document.getElementById('walletAddress').innerText;
    navigator.clipboard.writeText(address).then(function () {
        const msg = document.getElementById('copyMessage');
        msg.style.display = 'block';
        setTimeout(() => msg.style.display = 'none', 3000);
    });
}

const fadeInElements = document.querySelectorAll('.fade-in');

const observerOptions = {
    root: null, // The viewport
    rootMargin: '0px',
    threshold: 0.1 // Trigger when 10% of the element is visible
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Stop observing once it's in view
        }
    });
}, observerOptions);

fadeInElements.forEach(element => {
    observer.observe(element); // Start observing each fade-in element
});

document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.custom-accordion .accordion-item');

    items.forEach(item => {
        const header = item.querySelector('.accordion-header');

        header.addEventListener('click', () => {
            // Close all items
            items.forEach(i => {
                if (i !== item) {
                    i.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });
});

// Active Navigation Link on Scroll
document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");

    window.addEventListener("scroll", () => {
        let scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionTop = current.offsetTop - 100;
            const sectionHeight = current.offsetHeight;
            const sectionId = current.getAttribute("id");

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute("href").includes(`#${sectionId}`)) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
});




