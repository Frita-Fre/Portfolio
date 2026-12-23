
        // Set Current Year in Footer
        document.getElementById('year').textContent = new Date().getFullYear();

        // 1. Typing Animation in Hero Section
        const typingElement = document.getElementById('typing-text');
        const roles = ['Information System Student', 'Musician', 'Tech Enthusiast'];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {
            const currentRole = roles[roleIndex];
            if (isDeleting) {
                typingElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }

            let speed = isDeleting ? 45 : 90;

            if (!isDeleting && charIndex === currentRole.length) {
                speed = 1800;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                speed = 400;
            }
            setTimeout(typeEffect, speed);
        }
        document.addEventListener('DOMContentLoaded', typeEffect);

        // 2. Sticky Header & Active Nav Link on Scroll
        const header = document.getElementById('header');
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            header.classList.toggle('sticky-active', window.scrollY > 50);

            let currentSection = '';
            sections.forEach(sec => {
                const sectionTop = sec.offsetTop - 160;
                const sectionHeight = sec.offsetHeight;
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    currentSection = sec.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSection}`) {
                    link.classList.add('active');
                }
            });
        });

        // 3. Mobile Menu Toggle
        const menuBtn = document.getElementById('menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const menuIcon = menuBtn.querySelector('i');

        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
            menuIcon.classList.toggle('bx-menu');
            menuIcon.classList.toggle('bx-x');
        });

        document.querySelectorAll('.mobile-nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
                menuIcon.classList.add('bx-menu');
                menuIcon.classList.remove('bx-x');
            });
        });

        // 4. About "Read More" Interactive Toggle
        const readMoreBtn = document.getElementById('read-more-btn');
        const aboutMore = document.getElementById('about-more');

        readMoreBtn.addEventListener('click', () => {
            const isHidden = aboutMore.classList.contains('open')==false;
            aboutMore.classList.toggle('open');
            readMoreBtn.textContent = isHidden ? 'Read Less' : 'Read More';
        });

        // 5. Scroll Reveal & Skill Animations using IntersectionObserver
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');

                    // Animate Horizontal Skill Bars
                    entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
                        bar.style.width = bar.getAttribute('data-width');
                    });

                    // Animate Circular Progress Rings
                    entry.target.querySelectorAll('.circle-progress-bar').forEach(circle => {
                        const percent = circle.getAttribute('data-percent');
                        const radius = 45;
                        const circumference = 2 * Math.PI * radius; // ~283
                        const offset = circumference - (percent / 100) * circumference;
                        circle.style.strokeDashoffset = offset;
                    });

                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

        // 6. Portfolio filter
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.portfolio-card').forEach(card => {
        const show = btn.dataset.filter === 'all' || card.dataset.category === btn.dataset.filter;
        card.style.display = show ? '' : 'none';
    });
}));

// 7. Contact form: opens the visitor's email app with the message filled in
document.getElementById('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const body = `${v('message')}\n\n${v('name')}\n${v('email')}\n${v('address')}\n${v('phone')}`;
    location.href = `mailto:firehywotfissha@gmail.com?subject=${encodeURIComponent('Portfolio message from ' + v('name'))}&body=${encodeURIComponent(body)}`;
    const f = document.getElementById('form-feedback');
    f.textContent = 'Your email app should open. Press Send there to deliver the message.';
    f.classList.add('open');
});
