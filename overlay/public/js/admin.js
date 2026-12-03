/**
 * ---------------------------------------------------------------------------
 *  Admission Portal – admin screens
 * ---------------------------------------------------------------------------
 *  1. Delete buttons ask for confirmation (forms with data-confirm="…").
 *  2. Online Admission / Important Dates form:
 *       - "Other event"  → hides the admission-only fields
 *       - Notice Board unticked → dims the notice-only fields
 *  3. Users form: role "Admin" / "Super Admin" → permission boxes greyed out
 *     (an Admin has every permission automatically)
 *  4. Passwords (every input type="password"):
 *       - 👁 Show / Hide button
 *     Boxes with data-password-policy also get:
 *       - live checklist of the rule (App\Support\PasswordPolicy – keep in step)
 *       - "Suggest a strong password" button (fills both boxes and shows it)
 *     Boxes with data-password-confirm show "Passwords match / do not match".
 * ---------------------------------------------------------------------------
 */
(function () {
    'use strict';

    // 1. Confirmation before destructive actions
    document.querySelectorAll('form[data-confirm]').forEach((form) => {
        form.addEventListener('submit', (e) => {
            if (!window.confirm(form.dataset.confirm)) e.preventDefault();
        });
    });

    // 4. Passwords ------------------------------------------------------------
    //    Rule must match app/Support/PasswordPolicy.php
    const POLICY = [
        ['8 to 20 characters', (v) => v.length >= 8 && v.length <= 20],
        ['A capital letter (A–Z)', (v) => /[A-Z]/.test(v)],
        ['A small letter (a–z)', (v) => /[a-z]/.test(v)],
        ['A number (0–9)', (v) => /[0-9]/.test(v)],
        ['A special character (e.g. @ # $ % & * ! ?)', (v) => /[^A-Za-z0-9\s]/.test(v)],
        ['No spaces', (v) => v.length > 0 && !/\s/.test(v)]
    ];

    // Show / Hide on every password box
    document.querySelectorAll('input[type="password"]').forEach((input) => {
        const wrap = document.createElement('div');
        wrap.className = 'pw-wrap';
        input.parentNode.insertBefore(wrap, input);
        wrap.appendChild(input);
        const eye = document.createElement('button');
        eye.type = 'button';
        eye.className = 'pw-eye';
        eye.textContent = 'Show';
        eye.setAttribute('aria-label', 'Show password');
        eye.addEventListener('click', () => {
            const show = input.type === 'password';
            input.type = show ? 'text' : 'password';
            eye.textContent = show ? 'Hide' : 'Show';
            eye.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        });
        wrap.appendChild(eye);
    });

    /** Random password that meets the rule: 12 characters, no look-alike characters. */
    function suggestPassword() {
        const sets = ['ABCDEFGHJKLMNPQRSTUVWXYZ', 'abcdefghijkmnpqrstuvwxyz', '23456789', '@#$%&*!?'];
        const all = sets.join('');
        const rnd = (n) => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
        const chars = sets.map((set) => set[rnd(set.length)]);
        while (chars.length < 12) chars.push(all[rnd(all.length)]);
        for (let i = chars.length - 1; i > 0; i--) { const j = rnd(i + 1); [chars[i], chars[j]] = [chars[j], chars[i]]; }
        return chars.join('');
    }

    document.querySelectorAll('input[data-password-policy]').forEach((input) => {
        const form = input.form;
        const confirm = form ? form.querySelector('input[data-password-confirm]') : null;

        const list = document.createElement('ul');
        list.className = 'pw-rules';
        list.innerHTML = POLICY.map(([label]) => `<li>${label}</li>`).join('');

        const suggest = document.createElement('button');
        suggest.type = 'button';
        suggest.className = 'btn btn-sm btn-muted pw-suggest';
        suggest.textContent = 'Suggest a strong password';

        const wrap = input.closest('.pw-wrap') || input;
        wrap.insertAdjacentElement('afterend', list);
        list.insertAdjacentElement('afterend', suggest);

        const check = () => {
            const v = input.value;
            [...list.children].forEach((li, i) => li.classList.toggle('ok', POLICY[i][1](v)));
            list.classList.toggle('empty', v === '');
            if (confirm) syncConfirm();
        };

        let matchNote = null;
        const syncConfirm = () => {
            if (!matchNote) {
                matchNote = document.createElement('p');
                matchNote.className = 'pw-match';
                (confirm.closest('.pw-wrap') || confirm).insertAdjacentElement('afterend', matchNote);
            }
            if (!confirm.value) { matchNote.textContent = ''; return; }
            const same = confirm.value === input.value;
            matchNote.textContent = same ? '✔ Passwords match' : '✖ Passwords do not match';
            matchNote.classList.toggle('ok', same);
        };

        input.addEventListener('input', check);
        if (confirm) confirm.addEventListener('input', syncConfirm);

        suggest.addEventListener('click', () => {
            const pw = suggestPassword();
            input.value = pw;
            if (confirm) confirm.value = pw;
            [input, confirm].forEach((el) => {          // show it so it can be noted down
                if (!el) return;
                el.type = 'text';
                const eye = el.parentNode.querySelector('.pw-eye');
                if (eye) eye.textContent = 'Hide';
            });
            check();
        });

        // Block submit if a typed password does not meet the rule (server checks again)
        if (form) {
            form.addEventListener('submit', (e) => {
                const v = input.value;
                if (v && !POLICY.every(([, test]) => test(v))) {
                    e.preventDefault();
                    list.classList.add('shake');
                    input.focus();
                }
            });
        }
        check();
    });

    // 3. Users form
    const roleGroup = document.getElementById('userRole');
    if (roleGroup) {
        const boxes = document.getElementById('permissionBoxes');
        const note = document.getElementById('adminNote');
        const superNote = document.getElementById('superAdminNote');
        const syncRole = () => {
            const checked = roleGroup.querySelector('input[name="role"]:checked');
            const role = checked ? checked.value : 'user';
            // Admin and Super Admin have every section – ticks are not needed
            boxes.classList.toggle('is-disabled-block', role !== 'user');
            note.hidden = role !== 'admin';
            if (superNote) superNote.hidden = role !== 'super_admin';
        };
        roleGroup.addEventListener('change', syncRole);
        syncRole();
    }

    // 2. Online Admission / Important Dates form
    const categoryGroup = document.getElementById('eventCategory');
    if (!categoryGroup) return;

    const noticeTick = document.getElementById('showOnNotice');

    function syncEventForm() {
        const checked = categoryGroup.querySelector('input[name="category"]:checked');
        const isAdmission = checked && checked.value === 'admission';

        document.querySelectorAll('[data-admission-only]').forEach((el) => {
            el.hidden = !isAdmission;
        });
        document.querySelectorAll('[data-notice-only]').forEach((el) => {
            el.classList.toggle('is-dimmed', isAdmission && noticeTick && !noticeTick.checked);
        });
    }

    categoryGroup.addEventListener('change', syncEventForm);
    if (noticeTick) noticeTick.addEventListener('change', syncEventForm);
    syncEventForm();
})();
