// ── Footer year ──
document.getElementById('year').textContent = new Date().getFullYear();

// ── Navbar background on scroll ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', function () {
  if (window.scrollY > 60) {
    navbar.style.background = 'rgba(15,23,42,.97)';
  } else {
    navbar.style.background = 'rgba(15,23,42,.85)';
  }
});

// ── Smooth-scroll CTA ──
document.getElementById('cta-btn').addEventListener('click', function (e) {
  e.preventDefault();
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

// ── Contact form validation ──
const form       = document.getElementById('contact-form');
const nameInput  = document.getElementById('name');
const emailInput = document.getElementById('email');
const msgInput   = document.getElementById('message');
const successMsg = document.getElementById('form-success');

function setError(input, errorId, message) {
  document.getElementById(errorId).textContent = message;
  input.classList.toggle('invalid', !!message);
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function validate() {
  let valid = true;

  if (!nameInput.value.trim()) {
    setError(nameInput, 'name-error', 'Name is required.'); valid = false;
  } else { setError(nameInput, 'name-error', ''); }

  if (!emailInput.value.trim()) {
    setError(emailInput, 'email-error', 'Email is required.'); valid = false;
  } else if (!validateEmail(emailInput.value)) {
    setError(emailInput, 'email-error', 'Please enter a valid email address.'); valid = false;
  } else { setError(emailInput, 'email-error', ''); }

  if (!msgInput.value.trim()) {
    setError(msgInput, 'message-error', 'Message is required.'); valid = false;
  } else { setError(msgInput, 'message-error', ''); }

  return valid;
}

[nameInput, emailInput, msgInput].forEach(function (field) {
  field.addEventListener('input', function () {
    field.classList.remove('invalid');
    document.getElementById(field.id + '-error').textContent = '';
  });
});

form.addEventListener('submit', function (e) {
  e.preventDefault();
  if (!validate()) return;

  // ── Wire a real backend here (e.g. fetch to Formspree endpoint) ──
  successMsg.hidden = false;
  form.reset();
  successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
