let menuIcon = document.querySelector('#menu-button');
let navbar = document.querySelector('.nav-list');
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('.nav-list a');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

window.addEventListener('scroll', () => {
    let top = window.scrollY;

    sections.forEach(sec => {
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => link.classList.remove('active'));
            document.querySelector('.nav-list a[href*=' + id + ']').classList.add('active');
        }
    });

    navbar.classList.remove('active');
    menuIcon.classList.remove('bx-x');
});
