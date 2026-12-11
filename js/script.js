const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.textContent = isOpen ? '×' : '☰';
});
document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
    document.querySelectorAll('.main-nav a').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
  });
});
const checks = [...document.querySelectorAll('#factChecklist input')];
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
function updateChecklist() {
  const done = checks.filter(item => item.checked).length;
  progressBar.style.width = `${done / checks.length * 100}%`;
  progressText.textContent = `${done} dari ${checks.length} langkah`;
}
checks.forEach(item => item.addEventListener('change', updateChecklist));
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => backTop.classList.toggle('show', window.scrollY > 450));
backTop.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
document.getElementById('year').textContent = new Date().getFullYear();
