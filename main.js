import './style.css'

// ===================== Custom Cursor =====================
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
  if(cursor){
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  }
});
document.addEventListener('mousedown', () => { if(cursor) cursor.style.transform = 'scale(0.8)' });
document.addEventListener('mouseup', () => { if(cursor) cursor.style.transform = 'scale(1)' });

// ===================== Progress Bar & Back to Top =====================
const progressBar = document.querySelector('.progress-bar');
const backToTop = document.querySelector('#back-to-top');

window.addEventListener('scroll', () => {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  if(progressBar) progressBar.style.width = scrolled + "%";

  if(backToTop){
    if (window.scrollY > 500) backToTop.classList.add('active');
    else backToTop.classList.remove('active');
  }
});

// ===================== Scroll Reveal =====================
const revealElements = document.querySelectorAll('.reveal');
const scrollReveal = () => {
  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < window.innerHeight - 150) el.classList.add('active');
  });
}
window.addEventListener('scroll', scrollReveal);
scrollReveal(); // initial check

// ===================== Navbar Transparency =====================
const navbar = document.querySelector('#navbar');
window.addEventListener('scroll', () => {
  if(navbar){
    if (window.scrollY > 50) {
      navbar.style.padding = '15px 8%';
      navbar.style.background = 'rgba(10, 10, 12, 0.95)';
    } else {
      navbar.style.padding = '20px 8%';
      navbar.style.background = 'rgba(10, 10, 12, 0.8)';
    }
  }
});

// ===================== Mobile Menu Toggle =====================
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
if(menuBtn && navLinks){
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = menuBtn.querySelector('i');
    if(icon){
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    }
  });
}

// ===================== Intersection Observer Reveal =====================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) entry.target.classList.add('active');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===================== Hero Parallax Effect =====================
const heroVisual = document.querySelector('.hero-visual');
const heroContent = document.querySelector('.hero-content');
if(heroVisual){
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    heroVisual.style.transform = `translate(${x}px, ${y}px) rotateX(${-y/2}deg) rotateY(${x/2}deg)`;
    if(heroContent) heroContent.style.transform = `translate(${-x/2}px, ${-y/2}px)`;
  });
}

// ===================== Magnetic Buttons =====================
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x*0.3}px, ${y*0.3}px)`;
  });
  btn.addEventListener('mouseleave', () => btn.style.transform = 'translate(0,0)');
});

// ===================== Contact Form =====================
const contactForm = document.querySelector('.contact-form');
if(contactForm){
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button');
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Sending...';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = 'Message Sent! <i class="fas fa-check"></i>';
      btn.style.background = '#28a745';
      contactForm.reset();

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, 1500);
  });
}
