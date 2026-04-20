const toggleBtn = document.getElementById('theme-toggle');

// 1. Check if "dark-mode" was previously saved in LocalStorage
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
    toggleBtn.textContent = "☀️ Light Mode";
}

toggleBtn.addEventListener('click', () => {
    // 2. Toggle the class
    document.body.classList.toggle('dark-theme');

    // 3. Save the current state to LocalStorage
    if (document.body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
        toggleBtn.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem('theme', 'light');
        toggleBtn.textContent = "🌙 Dark Mode";
    }
});