(function(){
  const emailInput = document.getElementById('email');
  const emailShell = document.getElementById('emailShell');
  const emailError = document.getElementById('emailError');
  const emailValidIcon = document.getElementById('emailIconValid');
  const emailInvalidIcon = document.getElementById('emailIconInvalid');

  const passInput = document.getElementById('password');
  const passShell = document.getElementById('passShell');
  const passError = document.getElementById('passError');
  const togglePass = document.getElementById('togglePass');

  const seg1 = document.getElementById('seg1');
  const seg2 = document.getElementById('seg2');
  const seg3 = document.getElementById('seg3');
  const strengthLabel = document.getElementById('strengthLabel');

  const submitBtn = document.getElementById('submitBtn');
  const form = document.getElementById('loginForm');
  const jhumka = document.getElementById('jhumkaIcon');

  let emailValid = false;
  let passValid = false;

  function emailRegexTest(v){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  function validateEmail(showError){
    const v = emailInput.value.trim();
    emailShell.classList.remove('valid','invalid');
    emailValidIcon.classList.remove('show');
    emailInvalidIcon.classList.remove('show');

    if(v === ''){
      emailValid = false;
      emailError.textContent = showError ? 'Email is required.' : '';
      return;
    }
    if(!emailRegexTest(v)){
      emailValid = false;
      emailShell.classList.add('invalid');
      emailInvalidIcon.classList.add('show');
      emailError.textContent = 'Enter a valid email address.';
      return;
    }
    emailValid = true;
    emailShell.classList.add('valid');
    emailValidIcon.classList.add('show');
    emailError.textContent = '';
  }

  function scorePassword(v){
    let score = 0;
    if(v.length >= 8) score++;
    if(/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
    if(/[0-9]/.test(v)) score++;
    if(/[^A-Za-z0-9]/.test(v)) score++;
    return score; // 0-4
  }

  function validatePassword(showError){
    const v = passInput.value;
    passShell.classList.remove('valid','invalid');
    [seg1,seg2,seg3].forEach(s=>s.className='strength-seg');

    if(v === ''){
      passValid = false;
      passError.textContent = showError ? 'Password is required.' : '';
      strengthLabel.textContent = '\u00A0';
      return;
    }

    const score = scorePassword(v);
    const meetsMin = v.length >= 8 && /[A-Z]/.test(v) && /[0-9]/.test(v);

    if(score <= 1){
      seg1.classList.add('on-weak');
      strengthLabel.textContent = 'Weak';
    } else if(score <= 2){
      seg1.classList.add('on-mid'); seg2.classList.add('on-mid');
      strengthLabel.textContent = 'Fair';
    } else if(score === 3){
      seg1.classList.add('on-strong'); seg2.classList.add('on-strong'); seg3.classList.add('on-strong');
      strengthLabel.textContent = 'Good';
    } else {
      seg1.classList.add('on-strong'); seg2.classList.add('on-strong'); seg3.classList.add('on-strong');
      strengthLabel.textContent = 'Strong';
    }

    if(!meetsMin){
      passValid = false;
      passShell.classList.add('invalid');
      passError.textContent = 'Use 8+ characters, including one uppercase letter and one number.';
      return;
    }

    passValid = true;
    passShell.classList.add('valid');
    passError.textContent = '';
  }

  function refreshSubmit(){
    submitBtn.disabled = !(emailValid && passValid);
  }

  emailInput.addEventListener('input', ()=>{ validateEmail(false); refreshSubmit(); });
  emailInput.addEventListener('blur', ()=>{ validateEmail(true); refreshSubmit(); });

  passInput.addEventListener('input', ()=>{ validatePassword(false); refreshSubmit(); });
  passInput.addEventListener('blur', ()=>{ validatePassword(true); refreshSubmit(); });

  togglePass.addEventListener('click', ()=>{
    const isPass = passInput.type === 'password';
    passInput.type = isPass ? 'text' : 'password';
    togglePass.setAttribute('aria-label', isPass ? 'Hide password' : 'Show password');
  });

  form.addEventListener('submit', function(e){
    e.preventDefault();
    validateEmail(true);
    validatePassword(true);
    refreshSubmit();

    if(!emailValid || !passValid){
      [emailShell, passShell].forEach(shell=>{
        shell.classList.remove('shake');
        void shell.offsetWidth;
        shell.classList.add('shake');
      });
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in…';

    setTimeout(()=>{
      document.getElementById('loginState').style.display = 'none';
      document.getElementById('successView').classList.add('show');
      jhumka.classList.remove('jhumka-swing');
      jhumka.classList.add('bounce');
    }, 700);

    // Hand off to the site once the success moment has played
    setTimeout(()=>{
      window.location.href = 'dashboard.html';
    }, 1900);
  });
})();