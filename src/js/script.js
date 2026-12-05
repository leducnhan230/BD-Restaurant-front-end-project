const navbarMobile = document.querySelector('.navbar-mobile');
const toggleBtn = document.getElementById('menu-toggle-btn');
const dropdownBtn = document.querySelector('.navbar-mobile .dropdown > a');

toggleBtn.addEventListener('click', function () {
    navbarMobile.classList.toggle('open');
});

navbarMobile.addEventListener('click', function (e) {
    if (e.target === navbarMobile) {
        navbarMobile.classList.remove('open');
    }
});

dropdownBtn.addEventListener('click', function (e) {
    e.preventDefault();
    const subMenu = this.nextElementSibling;
    subMenu.classList.toggle('show');
});