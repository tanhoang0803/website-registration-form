/* ============================================================
   Dev Bootcamp Registration Form — script.js
   ============================================================ */

const STORAGE_KEY = 'devbootcamp_form';
const TOTAL_STEPS = 4;

let currentStep = 1;

/* ============================================================
   Init
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    loadFromStorage();
    setupPasswordToggle();
    setupPasswordStrength();
    setupPhoneFormat();
    setupCharCounter();
    setupChipCards();
    updateProgress(currentStep);

    document.getElementById('registration-form').addEventListener('submit', e => {
        e.preventDefault();
        if (validateStep(4)) submitForm();
    });
});

/* ============================================================
   Step Navigation
   ============================================================ */
function showStep(n) {
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.getElementById('step-' + n).classList.add('active');
    currentStep = n;
    updateProgress(n);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (n === 4) buildSummary();
    saveToStorage();
}

function nextStep() {
    if (validateStep(currentStep)) {
        saveToStorage();
        showStep(currentStep + 1);
    }
}

function prevStep() {
    saveToStorage();
    showStep(currentStep - 1);
}

/* ============================================================
   Progress Indicator
   ============================================================ */
function updateProgress(step) {
    for (let i = 1; i <= TOTAL_STEPS; i++) {
        const circle = document.getElementById('step-circle-' + i);
        circle.classList.remove('active', 'done');
        if (i < step) {
            circle.classList.add('done');
            circle.textContent = '\u2713'; // ✓
        } else if (i === step) {
            circle.classList.add('active');
            circle.textContent = i;
        } else {
            circle.textContent = i;
        }
    }

    // Connectors sit between steps: connector-1 is between steps 1-2, etc.
    for (let i = 1; i < TOTAL_STEPS; i++) {
        const conn = document.getElementById('connector-' + i);
        if (conn) conn.classList.toggle('done', i < step);
    }
}

/* ============================================================
   Validation
   ============================================================ */
function validateStep(step) {
    clearErrors();
    let valid = true;

    if (step === 1) {
        if (!val('first-name').trim()) {
            showErr('first-name', 'First name is required.');
            valid = false;
        }
        if (!val('last-name').trim()) {
            showErr('last-name', 'Last name is required.');
            valid = false;
        }
        const email = val('email').trim();
        if (!email || !isValidEmail(email)) {
            showErr('email', 'A valid email address is required.');
            valid = false;
        }
        const age = val('age');
        if (age !== '' && (parseInt(age, 10) < 15 || parseInt(age, 10) > 99)) {
            showErr('age', 'Age must be between 15 and 99.');
            valid = false;
        }
        const pw = val('password');
        if (!pw) {
            showErr('password', 'Password is required.');
            valid = false;
        } else if (pw.length < 8) {
            showErr('password', 'Password must be at least 8 characters.');
            valid = false;
        }
    }

    if (step === 2) {
        if (!val('role')) {
            showErr('role', 'Please select your current role.');
            valid = false;
        }
        if (!document.querySelector('input[name="experience"]:checked')) {
            showErr('experience', 'Please select your experience level.');
            valid = false;
        }
        const github = val('github').trim();
        if (github && !isValidUrl(github)) {
            showErr('github', 'Please enter a valid URL (e.g. https://github.com/username).');
            valid = false;
        }
    }

    if (step === 3) {
        if (!document.querySelector('input[name="program"]:checked')) {
            showErr('program', 'Please select a program track.');
            valid = false;
        }
        if (!val('schedule')) {
            showErr('schedule', 'Please select a preferred schedule.');
            valid = false;
        }
    }

    if (step === 4) {
        if (!document.getElementById('terms').checked) {
            showErr('terms', 'You must agree to the Terms of Service to proceed.');
            valid = false;
        }
    }

    return valid;
}

function val(id) {
    const el = document.getElementById(id);
    return el ? el.value : '';
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidUrl(url) {
    try { new URL(url); return true; } catch (_) { return false; }
}

function showErr(fieldId, msg) {
    const errEl  = document.getElementById('err-' + fieldId);
    const inputEl = document.getElementById(fieldId);
    if (errEl)   errEl.textContent = msg;
    if (inputEl) inputEl.classList.add('invalid');
}

function clearErrors() {
    document.querySelectorAll('.error-msg').forEach(el => (el.textContent = ''));
    document.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
}

/* ============================================================
   Password — strength meter
   ============================================================ */
function setupPasswordStrength() {
    const pwInput = document.getElementById('password');
    const bar     = document.getElementById('strength-bar');
    const label   = document.getElementById('strength-label');

    pwInput.addEventListener('input', () => {
        const pw = pwInput.value;
        let score = 0;
        if (pw.length >= 8)          score++;
        if (pw.length >= 12)         score++;
        if (/[A-Z]/.test(pw))        score++;
        if (/[0-9]/.test(pw))        score++;
        if (/[^A-Za-z0-9]/.test(pw)) score++;

        const levels = [
            { pct: '0%',   color: 'transparent', text: ''            },
            { pct: '20%',  color: '#ef4444',      text: 'Very Weak'  },
            { pct: '40%',  color: '#f97316',      text: 'Weak'       },
            { pct: '60%',  color: '#eab308',      text: 'Fair'       },
            { pct: '80%',  color: '#84cc16',      text: 'Strong'     },
            { pct: '100%', color: '#22c55e',      text: 'Very Strong'},
        ];

        const lvl = pw.length === 0 ? levels[0] : levels[score] || levels[levels.length - 1];
        bar.style.width      = lvl.pct;
        bar.style.background = lvl.color;
        label.textContent    = lvl.text;
        label.style.color    = lvl.color;
    });
}

/* ============================================================
   Password — show / hide toggle
   ============================================================ */
function setupPasswordToggle() {
    document.getElementById('toggle-pw').addEventListener('click', () => {
        const input = document.getElementById('password');
        const isHidden = input.type === 'password';
        input.type = isHidden ? 'text' : 'password';
        document.getElementById('pw-eye').textContent = isHidden ? '\uD83D\uDE48' : '\uD83D\uDC41'; // 🙈 / 👁
    });
}

/* ============================================================
   Phone auto-format  →  (555) 000-0000
   ============================================================ */
function setupPhoneFormat() {
    const phone = document.getElementById('phone');
    phone.addEventListener('input', () => {
        const digits = phone.value.replace(/\D/g, '').slice(0, 10);
        let formatted = '';
        if (digits.length === 0) {
            formatted = '';
        } else if (digits.length <= 3) {
            formatted = '(' + digits;
        } else if (digits.length <= 6) {
            formatted = '(' + digits.slice(0, 3) + ') ' + digits.slice(3);
        } else {
            formatted = '(' + digits.slice(0, 3) + ') ' + digits.slice(3, 6) + '-' + digits.slice(6);
        }
        phone.value = formatted;
    });
}

/* ============================================================
   Textarea character counter
   ============================================================ */
function setupCharCounter() {
    const textarea = document.getElementById('comments');
    const counter  = document.getElementById('char-count');
    textarea.addEventListener('input', () => {
        counter.textContent = textarea.value.length;
    });
}

/* ============================================================
   Chip / Radio card persistence hooks
   ============================================================ */
function setupChipCards() {
    document.querySelectorAll('.radio-card input[type="radio"]').forEach(input => {
        input.addEventListener('change', saveToStorage);
    });
    document.querySelectorAll('.chip input[type="checkbox"]').forEach(input => {
        input.addEventListener('change', saveToStorage);
    });
}

/* ============================================================
   Summary builder (Step 4)
   ============================================================ */
function buildSummary() {
    const rows = [
        ['Name',       val('first-name') + ' ' + val('last-name')],
        ['Email',      val('email')      || '\u2014'],
        ['Phone',      val('phone')      || '\u2014'],
        ['Age',        val('age')        || '\u2014'],
        ['Role',       getSelectText('role')      || '\u2014'],
        ['Experience', getRadioLabel('experience')|| '\u2014'],
        ['Tech Stack', getCheckedLabels('tech')   || 'None selected'],
        ['GitHub',     val('github')     || '\u2014'],
        ['Program',    getRadioLabel('program')   || '\u2014'],
        ['Schedule',   getSelectText('schedule')  || '\u2014'],
        ['Goals',      getCheckedLabels('goals')  || 'None selected'],
        ['Referral',   getSelectText('referral')  || '\u2014'],
    ];

    const container = document.getElementById('summary-table');
    container.innerHTML =
        '<div class="summary-table">' +
        rows.map(function(r) {
            return '<span class="summary-key">' + esc(r[0]) + '</span>' +
                   '<span class="summary-val">' + esc(r[1]) + '</span>';
        }).join('') +
        '</div>';
}

function getSelectText(id) {
    const sel = document.getElementById(id);
    if (!sel || !sel.value) return '';
    return sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : '';
}

function getRadioLabel(name) {
    const checked = document.querySelector('input[name="' + name + '"]:checked');
    if (!checked) return '';
    const card = checked.closest('.radio-card');
    if (card) {
        const strong = card.querySelector('strong');
        return strong ? strong.textContent : checked.value;
    }
    return checked.value;
}

function getCheckedLabels(name) {
    return Array.from(document.querySelectorAll('input[name="' + name + '"]:checked'))
        .map(function(el) {
            const chip = el.closest('.chip');
            return chip ? chip.textContent.trim() : el.value;
        })
        .join(', ');
}

function esc(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

/* ============================================================
   localStorage — save / load
   ============================================================ */
function saveToStorage() {
    const data = {
        step:       currentStep,
        firstName:  val('first-name'),
        lastName:   val('last-name'),
        email:      val('email'),
        phone:      val('phone'),
        age:        val('age'),
        role:       val('role'),
        experience: (document.querySelector('input[name="experience"]:checked') || {}).value || '',
        tech:       Array.from(document.querySelectorAll('input[name="tech"]:checked')).map(function(i) { return i.value; }),
        github:     val('github'),
        program:    (document.querySelector('input[name="program"]:checked') || {}).value || '',
        schedule:   val('schedule'),
        goals:      Array.from(document.querySelectorAll('input[name="goals"]:checked')).map(function(i) { return i.value; }),
        referral:   val('referral'),
        comments:   val('comments'),
        newsletter: document.getElementById('newsletter') ? document.getElementById('newsletter').checked : false,
    };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (_) {}
}

function loadFromStorage() {
    var data;
    try { data = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (_) { return; }
    if (!data) return;

    setVal('first-name', data.firstName);
    setVal('last-name',  data.lastName);
    setVal('email',      data.email);
    setVal('phone',      data.phone);
    setVal('age',        data.age);
    setVal('role',       data.role);
    setVal('github',     data.github);
    setVal('schedule',   data.schedule);
    setVal('referral',   data.referral);
    setVal('comments',   data.comments);

    if (data.experience) {
        var expEl = document.querySelector('input[name="experience"][value="' + data.experience + '"]');
        if (expEl) expEl.checked = true;
    }
    if (data.program) {
        var progEl = document.querySelector('input[name="program"][value="' + data.program + '"]');
        if (progEl) progEl.checked = true;
    }
    if (data.tech) {
        data.tech.forEach(function(v) {
            var el = document.querySelector('input[name="tech"][value="' + v + '"]');
            if (el) el.checked = true;
        });
    }
    if (data.goals) {
        data.goals.forEach(function(v) {
            var el = document.querySelector('input[name="goals"][value="' + v + '"]');
            if (el) el.checked = true;
        });
    }
    if (data.newsletter) {
        var nlEl = document.getElementById('newsletter');
        if (nlEl) nlEl.checked = true;
    }
    if (data.comments) {
        document.getElementById('char-count').textContent = (data.comments || '').length;
    }
    if (data.step && data.step >= 1 && data.step <= TOTAL_STEPS) {
        showStep(data.step);
    }
}

function setVal(id, value) {
    var el = document.getElementById(id);
    if (el && value !== undefined && value !== null) el.value = value;
}

/* ============================================================
   Submit & Reset
   ============================================================ */
function submitForm() {
    const firstName = val('first-name');
    const lastName  = val('last-name');
    const email     = val('email');
    const program   = getRadioLabel('program');
    const appId     = 'DB-' + (Math.floor(Math.random() * 90000) + 10000);

    // Hide the main app, show success overlay
    document.getElementById('app').classList.add('hidden');
    document.getElementById('success-screen').classList.remove('hidden');

    document.getElementById('success-message').textContent =
        'Thanks, ' + firstName + '! We\u2019ve received your application for the ' + program + ' program.';

    document.getElementById('success-details').innerHTML =
        '<strong>Application ID:</strong> #' + esc(appId) + '<br>' +
        '<strong>Name:</strong> '     + esc(firstName + ' ' + lastName) + '<br>' +
        '<strong>Email:</strong> '    + esc(email)   + '<br>' +
        '<strong>Program:</strong> '  + esc(program) + '<br>' +
        '<strong>Next Steps:</strong> Check your inbox \u2014 ' +
        'we\u2019ll send a confirmation email within 24 hours.';

    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
}

function resetForm() {
    document.getElementById('registration-form').reset();
    document.querySelectorAll('.invalid').forEach(function(el) { el.classList.remove('invalid'); });
    document.querySelectorAll('.error-msg').forEach(function(el) { el.textContent = ''; });

    const bar   = document.getElementById('strength-bar');
    const label = document.getElementById('strength-label');
    if (bar)   { bar.style.width = '0'; bar.style.background = 'transparent'; }
    if (label) { label.textContent = ''; }

    document.getElementById('char-count').textContent = '0';

    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}

    document.getElementById('success-screen').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');

    currentStep = 1;
    showStep(1);
}
