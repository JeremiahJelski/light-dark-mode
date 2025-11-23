const toggleSwitch = document.querySelector('input[type="checkbox"]');
const nav = document.getElementById('nav');
const toggleIcon = document.getElementById('toggle-icon');
const image1 = document.getElementById('image1');
const image2 = document.getElementById('image2');
const image3 = document.getElementById('image3');
const textBox = document.getElementById('toggle-text');
const moonIcon = document.getElementById('fa-moon');
const sunIcon = document.getElementById('fa-sun');

// Dark or Light Images
function imageMode(colorMode) {
  image1.src = `img/undraw_proud_coder_${colorMode}.svg`;
  image2.src = `img/undraw_feeling_proud_${colorMode}.svg`;
  image3.src = `img/undraw_conceptual_idea_${colorMode}.svg`;
}

// Dark mode 
function darkMode() {
    nav.style.backgroundColor = 'rgb(0 0 0 / 50%)';
    toggleIcon.children[0].textContent = 'Dark Mode';
    sunIcon.style.display = 'none';
    moonIcon.style.display = 'inline';
    imageMode('dark');
}

// Light mode
function lightMode() {
    nav.style.backgroundColor = 'rgb(250, 250, 250, 50%)';
    toggleIcon.children[0].textContent = 'Light Mode';
    sunIcon.style.display = 'inline';
    moonIcon.style.display = 'none';
    imageMode('light');
}
// Switch theme dynamically
function switchTheme(event){
    if (event.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        darkMode();
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        lightMode();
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
        darkMode();
    } else {
        toggleSwitch === 'light';
        lightMode();
    }
}
