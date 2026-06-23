const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav a');
const toTop = document.querySelector('.to-top');
const slides = document.querySelectorAll('.hero__slide');
const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.dot');
const form = document.querySelector('#contactForm');
const formStatus = document.querySelector('#formStatus');

let slideIndex = 0;
let testimonialIndex = 0;

const setActiveSlide = (index) => {
  slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
};

const nextSlide = () => {
  slideIndex = (slideIndex + 1) % slides.length;
  setActiveSlide(slideIndex);
};

const setActiveTestimonial = (index) => {
  testimonials.forEach((item, i) => item.classList.toggle('is-active', i === index));
  dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
};

navToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    testimonialIndex = index;
    setActiveTestimonial(testimonialIndex);
  });
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();

  const fields = ['name', 'email', 'phone', 'message'];
  let valid = true;

  fields.forEach((field) => {
    const input = form.elements[field];
    const error = document.querySelector(`[data-error-for="${field}"]`);
    const value = input.value.trim();
    let message = '';

    if (!value) {
      message = 'This field is required.';
    } else if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      message = 'Please enter a valid email address.';
    } else if (field === 'phone' && value.length < 7) {
      message = 'Please enter a valid phone number.';
    }

    if (error) error.textContent = message;
    input.setAttribute('aria-invalid', String(Boolean(message)));
    if (message) valid = false;
  });

  if (valid) {
    formStatus.textContent = 'Thank you. Your message has been prepared for submission.';
    form.reset();
    form.querySelectorAll('.error').forEach((error) => {
      error.textContent = '';
    });
    form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.setAttribute('aria-invalid', 'false'));
  } else {
    formStatus.textContent = 'Please fix the highlighted fields and try again.';
  }
});

document.addEventListener('scroll', () => {
  toTop.classList.toggle('is-visible', window.scrollY > 500);
});

toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

setActiveSlide(slideIndex);
setActiveTestimonial(testimonialIndex);
setInterval(nextSlide, 5000);
