/* ══════════════════════════════
   AGE CALCULATOR LOGIC
══════════════════════════════ */
function calculateAge() {
  clearAgeErrors();
  const dayVal = document.getElementById('inp-day').value.trim();
  const monthVal = document.getElementById('inp-month').value.trim();
  const yearVal = document.getElementById('inp-year').value.trim();
  const currentYear = new Date().getFullYear();

  let valid = true;
  if (!dayVal) { showFieldError('day', 'Day is required'); valid = false; }
  else if (+dayVal < 1 || +dayVal > 31) { showFieldError('day', 'Day must be 1–31'); valid = false; }
  if (!monthVal) { showFieldError('month', 'Month is required'); valid = false; }
  else if (+monthVal < 1 || +monthVal > 12) { showFieldError('month', 'Month must be 1–12'); valid = false; }
  if (!yearVal) { showFieldError('year', 'Year is required'); valid = false; }
  else if (+yearVal < 1900 || +yearVal > currentYear) { showFieldError('year', `Year must be 1900–${currentYear}`); valid = false; }
  if (!valid) return;

  const day = +dayVal, month = +monthVal, year = +yearVal;
  const birth = new Date(year, month - 1, day);

  if (birth.getFullYear() !== year || birth.getMonth() !== month - 1 || birth.getDate() !== day) {
    showGlobalError('This date does not exist. Please check day/month.'); return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (birth > today) { showGlobalError('Date of birth cannot be in the future.'); return; }

  // Age
  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();
  if (days < 0) { months--; const prev = new Date(today.getFullYear(), today.getMonth(), 0); days += prev.getDate(); }
  if (months < 0) { years--; months += 12; }

  // Next birthday
  let nextBday = new Date(today.getFullYear(), month - 1, day);
  if (nextBday <= today) nextBday.setFullYear(today.getFullYear() + 1);
  const daysUntil = Math.round((nextBday - today) / 86400000);

  // Day of week
  const weekdays = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const bornOn = weekdays[birth.getDay()];

  document.getElementById('res-years').textContent = years;
  document.getElementById('res-months').textContent = months;
  document.getElementById('res-days').textContent = days;
  document.getElementById('res-birthday').textContent =
    daysUntil === 0 ? "🎉 Happy Birthday! It's today!" : `Your next birthday is in ${daysUntil} day${daysUntil !== 1 ? 's' : ''}`;
  document.getElementById('res-weekday').textContent = `You were born on a ${bornOn}`;
  document.getElementById('result-card').classList.add('visible');
}

function resetAge() {
  ['inp-day', 'inp-month', 'inp-year'].forEach(id => {
    document.getElementById(id).value = '';
    document.getElementById(id).classList.remove('error');
  });
  clearAgeErrors();
  document.getElementById('result-card').classList.remove('visible');
}

function showFieldError(field, msg) {
  document.getElementById('inp-' + field).classList.add('error');
  document.getElementById('err-' + field).textContent = msg;
}

function showGlobalError(msg) {
  const el = document.getElementById('global-error');
  el.textContent = msg;
  el.classList.add('visible');
}

function clearAgeErrors() {
  ['day', 'month', 'year'].forEach(f => {
    document.getElementById('inp-' + f).classList.remove('error');
    document.getElementById('err-' + f).textContent = '';
  });
  const ge = document.getElementById('global-error');
  ge.textContent = '';
  ge.classList.remove('visible');
  document.getElementById('result-card').classList.remove('visible');
}
