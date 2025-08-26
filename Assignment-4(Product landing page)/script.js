// Hamburger Menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// Parallax Hero Image
const heroImg = document.querySelector('.parallax-img');
window.addEventListener('scroll', () => {
  if (heroImg) {
    const scrollY = window.scrollY;
    heroImg.style.transform = `translateY(${scrollY * 0.08}px) scale(1.05)`;
  }
});

// Reveal Feature Cards on Scroll
const reveals = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
  const trigger = window.innerHeight * 0.92;
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.classList.add('revealed');
    }
  });
};
window.addEventListener('scroll', revealOnScroll);
document.addEventListener('DOMContentLoaded', revealOnScroll);

// Animated Counters
function animateCounter(el, target, duration=1800) {
  let start = 0;
  const isFloat = String(target).includes('.');
  const dec = isFloat ? 1 : 0;
  target = Number(target);
  const increment = (target - start) / (duration / 18);
  function update() {
    start += increment;
    if ((increment > 0 && start >= target) || (increment < 0 && start <= target)) {
      el.textContent = target.toLocaleString(undefined, {minimumFractionDigits: dec, maximumFractionDigits: dec});
    } else {
      el.textContent = start.toLocaleString(undefined, {minimumFractionDigits: dec, maximumFractionDigits: dec});
      requestAnimationFrame(update);
    }
  }
  update();
}
let countersAnimated = false;
window.addEventListener('scroll', () => {
  if (countersAnimated) return;
  const statsSection = document.getElementById('stats');
  const rect = statsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.8) {
    countersAnimated = true;
    document.querySelectorAll('.stat-number').forEach(el => {
      animateCounter(el, el.getAttribute('data-target'));
    });
  }
});

// Testimonial Carousel
const slides = document.querySelectorAll('.testimonial-slide');
let currentSlide = 0;
const showSlide = idx => {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === idx);
  });
};
showSlide(currentSlide);
document.getElementById('carouselPrev').addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
});
document.getElementById('carouselNext').addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
});
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 6000);

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', function() {
    const alreadyActive = this.classList.contains('active');
    document.querySelectorAll('.faq-question').forEach(q => q.classList.remove('active'));
    document.querySelectorAll('.faq-answer').forEach(a => a.style.maxHeight = null);
    if (!alreadyActive) {
      this.classList.add('active');
      const answer = this.nextElementSibling;
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
contactForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!name || !email || !message) {
    formMsg.style.color = '#e94f37';
    formMsg.textContent = "Please fill all fields.";
    return;
  }
  formMsg.style.color = '#27ae60';
  formMsg.textContent = "Thank you for contacting us! We'll get back to you soon.";
  contactForm.reset();
  setTimeout(() => { formMsg.textContent = ""; }, 3000);
});

// Pricing Select Button Alert
document.querySelectorAll('.btn-select').forEach(btn => {
  btn.addEventListener('click', () => {
    alert('Thank you for choosing a plan! Our team will contact you soon.');
  });
});

// Newsletter Subscription
const newsletterForm = document.getElementById('newsletterForm');
const newsletterMsg = document.getElementById('newsletterMsg');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value.trim();
    if (!/^[\w\.\-]+@[\w\-]+\.\w+$/.test(email)) {
      newsletterMsg.style.color = '#e94f37';
      newsletterMsg.textContent = "Please enter a valid email.";
      return;
    }
    newsletterMsg.style.color = '#27ae60';
    newsletterMsg.textContent = "Subscribed! You'll receive updates soon.";
    newsletterForm.reset();
    setTimeout(() => { newsletterMsg.textContent = ""; }, 3000);
  });
}

// Floating background elements
document.addEventListener('DOMContentLoaded', () => {
  // Only add if not added already
  if (!document.querySelector('.floating-bg')) {
    const header = document.querySelector('header');
    ['one','two','three'].forEach(cls => {
      const bg = document.createElement('div');
      bg.className = `floating-bg ${cls}`;
      header.appendChild(bg);
    });
  }
});

// Smooth scroll & Active nav for sections
const navLinksEls = document.querySelectorAll('.nav-links li');
const sectionIds = ['features','stats','testimonials','faq','pricing','contact'];
const sectionEls = sectionIds.map(id => document.getElementById(id));
function setActiveNav() {
  let idx = 0;
  sectionEls.forEach((sec, i) => {
    if (sec && window.scrollY + 120 >= sec.offsetTop) idx = i;
  });
  navLinksEls.forEach((li, i) => {
    if(i === idx) li.classList.add('active');
    else li.classList.remove('active');
  });
  // Hamburger active color (for mobile)
  if (window.innerWidth <= 850 && navLinks.classList.contains('active')) {
    hamburger.classList.add('active');
  }
}
window.addEventListener('scroll', setActiveNav);
window.addEventListener('resize', setActiveNav);
document.addEventListener('DOMContentLoaded', setActiveNav);

// Smooth scrolling for anchor links (for older browsers)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: 'smooth'
      });
    }
  });
});

// === Dark/Light Mode Toggle ===
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  themeToggle.textContent = document.body.classList.contains('light-mode') ? '☀️' : '🌙';
});

// === Scroll to Top Button ===
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollTopBtn.style.display = 'block';
  } else {
    scrollTopBtn.style.display = 'none';
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
