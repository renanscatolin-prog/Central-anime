// Função para alternar Dark/Light Mode
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const body = document.body;

// Carrega o tema salvo no localStorage
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark-mode';

    if (savedTheme === 'light-mode') {
        body.classList.add('light-mode');
        themeToggle.textContent = '☀️';
    } else {
        body.classList.remove('light-mode');
        themeToggle.textContent = '🌙';
    }
}

// Alterna entre Dark e Light Mode
function toggleTheme() {
    if (body.classList.contains('light-mode')) {
        // Mudar para Dark Mode
        body.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark-mode');
        themeToggle.textContent = '🌙';
    } else {
        // Mudar para Light Mode
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light-mode');
        themeToggle.textContent = '☀️';
    }
}

// Event Listener para o botão
themeToggle.addEventListener('click', toggleTheme);

// Carrega o tema ao iniciar a página
loadTheme();
