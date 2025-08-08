function showTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.add('hidden');
  });

  document.querySelectorAll('.tab').forEach(btn => {
    btn.classList.remove('active');
  });

  document.getElementById(tabId).classList.remove('hidden');
  event.target.classList.add('active');
}

function toggleTheme() {
  const body = document.body;
  const label = document.getElementById('themeLabel');
  const isDark = body.classList.toggle('dark-mode');
  label.textContent = isDark ? '🌙 Dark Mode' : '☀️ Light Mode';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    document.getElementById('themeSwitcher').checked = true;
    document.getElementById('themeLabel').textContent = '🌙 Dark Mode';
  }
});

