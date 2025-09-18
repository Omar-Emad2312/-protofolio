const html = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');


if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  html.setAttribute('data-theme', 'dark');
  themeToggle.textContent = '☀️';
} else {
  html.setAttribute('data-theme', 'light');
  themeToggle.textContent = '🌙';
}


themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
});


const sections = document.querySelectorAll('.section');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

sections.forEach(section => observer.observe(section));


document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});


const topBtn = document.getElementById("back-to-top");
window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


const trail = document.createElement("div");
trail.style.position = "fixed";
trail.style.zIndex = "9999";
trail.style.width = "8px";
trail.style.height = "8px";
trail.style.borderRadius = "50%";
trail.style.background = "var(--primary-color)";
trail.style.pointerEvents = "none";
trail.style.transition = "transform 0.1s ease-out";
document.body.appendChild(trail);

window.addEventListener("mousemove", e => {
  trail.style.transform = `translate(${e.pageX}px, ${e.pageY}px)`;
});
