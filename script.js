const toggleSwitch = document.querySelector('input[type="checkbox"]');
const nav = document.getElementById('nav');
const toggleIcon = document.getElementById('toggle-icon');
const images = document.querySelectorAll('#image1, #image2, #image3');
const textBox = document.getElementById('toggle-text');
const moonIcon = document.getElementById('fa-moon');
const sunIcon = document.getElementById('fa-sun');

// Dark or Light Images
function imageMode(colorMode) {
    console.log(colorMode);
    images[0].src = `img/undraw_proud_coder_${colorMode}.svg`;
    images[1].src = `img/undraw_feeling_proud_${colorMode}.svg`;
    images[2].src = `img/undraw_conceptual_idea_${colorMode}.svg`;
}

function toggleDarkLightMode(isDark) {
    nav.style.backgroundColor = isDark ?  'rgb(0 0 0 / 30%)' : 'rgb(255 255 255 / 30%)';
    toggleIcon.children[0].textContent = isDark ? 'Light Mode' : 'Dark Mode';
    sunIcon.style.display = isDark ? 'none': 'inline';
    moonIcon.style.display = isDark ? 'inline' : 'none';
    isDark ? imageMode('dark') : imageMode('light');
}


// Switch theme dynamically
function switchTheme(event){
    if (event.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        toggleDarkLightMode(true);
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        toggleDarkLightMode(false);
    }
}


// Event listener
toggleSwitch.addEventListener('change', switchTheme);

// Check local storage
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') {
        toggleSwitch.checked = true;
        toggleDarkLightMode(true)
    } else {
        toggleSwitch === 'light';
        toggleDarkLightMode(false)
    }
}
