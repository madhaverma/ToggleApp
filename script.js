const toggle = document.querySelector('#mode-toggle');
const currentTheme = localStorage.getItem('theme');

// 1. Check for saved user preference on load
if (currentTheme === 'dark') {
    document.body.classList.add('dark-theme');
    toggle.checked = true;
}

// 2. Listen for toggle changes
toggle.addEventListener('change', () => {
    if (toggle.checked) {
        document.body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light');
    }
});