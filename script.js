const btnswitch = document.querySelector('#checkbox');
const icon = document.querySelector('#mode i');
const textIcon = document.querySelector('#mode .text');
const body = document.body;
const images = document.querySelectorAll('.svg-image');

function mode() {

    if (btnswitch.checked) {
        icon.classList.replace('fa-moon', 'fa-sun');
        textIcon.textContent = 'Light Mode';
        body.setAttribute('theme', 'light');

        setImages('_dark.svg', '_light.svg')
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
        textIcon.textContent = 'Dark Mode';
        body.setAttribute('theme', 'dark');

        setImages('_light.svg', '_dark.svg')
    }
}

function setImages(firstTheme, secondTheme) {
    images.forEach(image => {
        const path = image.src;
        const newPath = path.replace(firstTheme, secondTheme);
        image.src = newPath;
    });
}

btnswitch.addEventListener('change', mode);
mode();
