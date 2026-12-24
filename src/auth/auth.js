(() => {
  const params = new URLSearchParams(location.search);
  const role = params.get('role') === 'supplier' ? 'supplier' : 'retailer';
  const roleLabel = role[0].toUpperCase() + role.slice(1);
  document.querySelectorAll('[data-role-label]').forEach(el => el.textContent = roleLabel);
  document.querySelectorAll('[data-role-link]').forEach(link => {
    const target = link.dataset.roleLink;
    link.href = `${target}.html?role=${role}`;
  });
  const slides = [...document.querySelectorAll('.hero-slide')];
  if (slides.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let index = 0;
    setInterval(() => { slides[index].classList.remove('active'); index = (index + 1) % slides.length; slides[index].classList.add('active'); }, 20000);
  }
  document.querySelectorAll('.pw-toggle').forEach(button => button.addEventListener('click', () => {
    const input = button.parentElement.querySelector('input');
    input.type = input.type === 'password' ? 'text' : 'password';
    button.setAttribute('aria-label', input.type === 'password' ? 'Show password' : 'Hide password');
  }));
  const toast = message => { const el = document.getElementById('toast'); if (!el) return; el.textContent = message; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 2400); };
  const login = document.getElementById('loginForm');
  login?.addEventListener('submit', event => { event.preventDefault(); toast('Sign in details received. Connect account authentication to continue.'); });
  const forgot = document.getElementById('forgotForm');
  forgot?.addEventListener('submit', event => { event.preventDefault(); sessionStorage.setItem('campushub.auth.phone', document.getElementById('phone-f').value.trim()); location.href = `verify-otp.html?role=${role}&flow=reset`; });
  const otpForm = document.getElementById('otpForm');
  if (otpForm) {
    const boxes = [...otpForm.querySelectorAll('.otp-box')];
    boxes.forEach((box, index) => {
      box.addEventListener('input', () => { if (box.value && boxes[index + 1]) boxes[index + 1].focus(); });
      box.addEventListener('keydown', event => { if (event.key === 'Backspace' && !box.value && boxes[index - 1]) boxes[index - 1].focus(); });
      box.addEventListener('paste', event => { const text = event.clipboardData.getData('text').slice(0, 6); if (text) { event.preventDefault(); text.split('').forEach((character, i) => { if (boxes[i]) boxes[i].value = character; }); boxes[Math.min(text.length, 5)].focus(); } });
    });
    otpForm.addEventListener('submit', event => { event.preventDefault(); toast('Code entered. Connect OTP verification to continue.'); });
  }
  const flow = params.get('flow');
  const heading = document.getElementById('otpHeading');
  const sub = document.getElementById('otpSub');
  if (heading && flow === 'reset') { heading.textContent = 'Verify your reset code'; sub.textContent = `Enter the 6-digit code sent to ${sessionStorage.getItem('campushub.auth.phone') || 'your phone number'}.`; }
  const resend = document.getElementById('resendLink');
  resend?.addEventListener('click', event => { event.preventDefault(); toast('A new code can be sent once SMS delivery is connected.'); });
})();
