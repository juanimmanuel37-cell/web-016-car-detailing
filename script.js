(() => {
  // ---------- Mobile navigation ----------
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  const setNav = open => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setNav(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.tagName === 'A') setNav(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setNav(false); toggle.focus(); }
  });

  // ---------- Form validation ----------
  const form = document.getElementById('enquiry');
  const status = document.getElementById('status');
  const today = new Date().toISOString().split('T')[0];
  form.date.min = today;

  const rules = {
    name: v => !v.trim() ? 'Name is required.'
      : v.trim().length < 3 ? 'Name must be at least 3 characters.'
      : !/^[\p{L}\s.'-]+$/u.test(v.trim()) ? 'Name may only contain letters.' : '',
    email: v => !v.trim() ? 'Email is required.'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? 'Invalid email format, e.g. name@email.com.' : '',
    phone: v => !v.trim() ? 'WhatsApp number is required.'
      : !/^(\+62|62|0)8[1-9][0-9]{7,10}$/.test(v.replace(/[\s-]/g, '')) ? 'Invalid number. Use 08123456789 or +628123456789.' : '',
    package: v => v ? '' : 'Please select a package.',
    date: v => !v ? 'Date is required.' : v < today ? 'Date cannot be in the past.' : '',
    message: v => v.length > 300 ? 'Message must be 300 characters or fewer.' : ''
  };

  const check = field => {
    const msg = rules[field.name](field.value);
    document.getElementById(field.id + '-err').textContent = msg;
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  };

  Object.keys(rules).forEach(n => {
    const f = form.elements[n];
    f.addEventListener('blur', () => check(f));
    f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    status.className = 'status';
    const fields = Object.keys(rules).map(n => form.elements[n]);
    const invalid = fields.filter(f => !check(f));
    if (invalid.length) {
      status.textContent = `Please fix ${invalid.length} field${invalid.length>1?'s':''} before submitting.`;
      invalid[0].focus();
      return;
    }
    // Prototype: no data is sent.
    status.classList.add('ok');
    status.textContent = `Thank you, ${form.name.value.trim()}! Your enquiry about the ${form.package.value} package was recorded (simulation only, no data was sent).`;
    form.reset();
    fields.forEach(f => f.removeAttribute('aria-invalid'));
  });
})();