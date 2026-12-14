const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) root.dataset.theme = savedTheme;
function updateThemeIcon(){ themeIcon.textContent = root.dataset.theme === 'dark' ? '☼' : '☾'; }
updateThemeIcon();
themeToggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('portfolio-theme', root.dataset.theme);
  updateThemeIcon();
});

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const projectInfo = {
  sih: {
    eyebrow: 'TEAM ACHIEVEMENT · FULL-STACK',
    title: 'Smart India Hackathon',
    description: 'Led a team to design, build and deploy a full-stack application that won first place at the inter-college level. This achievement reflects collaboration, ownership and a focus on solving a defined problem. Add the project name, problem statement and technologies used here before publishing.',
    tags: ['Team Leadership', 'Full-stack Application', 'Problem Solving']
  },
  expense: {
    eyebrow: 'PYTHON · BEGINNER PROJECT',
    title: 'Expense Tracker',
    description: 'A beginner Python project created to practise core programming concepts, accept expense entries, display records and calculate totals. An early Tkinter interface experiment was also started. Add a GitHub repository link when the project is ready to share.',
    tags: ['Python', 'Tkinter', 'User Input', 'Calculations']
  }
};
const modal = document.getElementById('projectModal');
document.querySelectorAll('.project-open').forEach(button => button.addEventListener('click', () => {
  const info = projectInfo[button.dataset.project];
  document.getElementById('modalEyebrow').textContent = info.eyebrow;
  document.getElementById('modalTitle').textContent = info.title;
  document.getElementById('modalDescription').textContent = info.description;
  document.getElementById('modalTags').innerHTML = info.tags.map(tag => `<span>${tag}</span>`).join('');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}));
function closeModal(){
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  });
}, {threshold: 0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
document.getElementById('year').textContent = new Date().getFullYear();
