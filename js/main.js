/* Navigation toggle and form validation */
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#primary-nav');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');
    let ok = true;
    ['name','email','message'].forEach(id => {
      const err = document.getElementById(id + '-error');
      if (err) err.textContent = '';
    });
    if (!name.value.trim()) {
      document.getElementById('name-error').textContent = 'Please enter your name.';
      ok = false;
    }
    if (!email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      document.getElementById('email-error').textContent = 'Please enter a valid email.';
      ok = false;
    }
    if (!message.value.trim()) {
      document.getElementById('message-error').textContent = 'Please enter a message.';
      ok = false;
    }
    if (!ok) {
      e.preventDefault();
      form.scrollIntoView({behavior:'smooth', block:'center'});
    } else {
      e.preventDefault();
      alert('Thanks! In production, hook this form up to your preferred service.');
      form.reset();
    }
  });
}
