/**
 * ===========================================================================
 *  Admission Portal – Home page behaviour
 * ===========================================================================
 *  Reads the page data that Laravel prints into `window.PORTAL`
 *  (see App\Services\PortalDataService) and the UI text from
 *  `window.PORTAL_TEXT` (public/js/portal-lang.js), then fills every box on
 *  the home page.
 *
 *  Sections in this file
 *    1.  Helpers ............... DOM shortcuts, escaping, date formatting
 *    2.  State ................. current language, today's date, page data
 *    3.  Admission & events .... which admission announcements are live
 *    4.  Header & navigation ... top bar, menu, mobile burger
 *    5.  Student login ......... client-side validation only
 *    6.  Admission popup ....... "Admissions open" dialog
 *    7.  Notice board .......... latest notices, scrolling, archive, "View all"
 *    8.  Important dates ....... schedule table, level filter, date picker
 *    9.  Help desk ............. section → course → contact card
 *   10.  Admission process ..... category cards + step-by-step dialog
 *   11.  Fee structure ......... section → course group → classes
 *   12.  Static content ........ instructions, documents, FAQ, footer
 *   13.  Render & start-up ..... language switch, first render
 *
 *  No external libraries are used. All dynamic text is escaped before it is
 *  written into the page.
 * ===========================================================================
 */
(function () {
    'use strict';

    /* -----------------------------------------------------------------------
     * 1. Helpers
     * --------------------------------------------------------------------- */
    const $ = (id) => document.getElementById(id);
    const icon = window.PortalIcons.svg;

    /** Escapes text before it is inserted as HTML. */
    const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));

    /** Indian-rupee format; 0 is shown as a dash (e.g. no freeship amount). */
    const rupees = (n) => (n === 0 ? '—' : '₹' + Number(n).toLocaleString('en-IN'));

    /** Builds a tel: link from a printed phone number. */
    const telLink = (phone) => 'tel:' + String(phone).replace(/[^0-9+]/g, '');

    /** localStorage / sessionStorage wrappers that never throw (private mode etc.). */
    const storage = {
        get: (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } },
        set: (key, val) => { try { localStorage.setItem(key, val); } catch (e) { /* ignore */ } }
    };
    const session = {
        get: (key) => { try { return sessionStorage.getItem(key); } catch (e) { return null; } },
        set: (key, val) => { try { sessionStorage.setItem(key, val); } catch (e) { /* ignore */ } }
    };

    /** Converts "YYYY-MM-DD" to a Date at the start (or end) of that day. */
    const toDate = (ymd, endOfDay) => new Date(ymd + (endOfDay ? 'T23:59:59' : 'T00:00:00'));

    /** Formats a Date as "YYYY-MM-DD" (local time). */
    const toYmd = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

    /* -----------------------------------------------------------------------
     * 2. State
     * --------------------------------------------------------------------- */
    const DATA = window.PORTAL || {};
    const TEXT = window.PORTAL_TEXT || {};
    const STEPS = window.PORTAL_PROCESS || {};

    /* Lists edited in the admin area (/admin/content/…) replace the built-in text
     * of portal-lang.js. A list not yet entered in the admin area is not sent,
     * so the built-in text stays. See App\Services\PortalDataService::content(). */
    (function applyAdminContent(c) {
        if (!c) return;
        ['en', 'mr', 'hi'].forEach((l) => {
            if (!TEXT[l]) return;
            if (c.instructions) TEXT[l].instructions = c.instructions[l];
            if (c.documents) TEXT[l].docs = c.documents[l];
            if (c.faq) TEXT[l].faq = c.faq[l];
            if (c.process && c.process[l]) STEPS[l] = Object.assign({}, STEPS[l], c.process[l]);
        });
    })(DATA.content);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayYmd = toYmd(today);

    let lang = storage.get('portal_lang') || DATA.defaultLanguage || 'en';
    if (!TEXT[lang]) lang = 'en';

    /** Text for the current language. */
    const t = () => TEXT[lang];

    /** Picks the current language from a { en, mr, hi } object (falls back to English). */
    const pick = (value) => (value == null ? '' : typeof value === 'string' ? value : (value[lang] || value.en || ''));

    /** Locale used for dates in the current language. */
    const locale = () => (lang === 'en' ? 'en-IN' : lang + '-IN');

    /** "05 Dec 2026" in the current language. */
    const formatDate = (ymd) => new Intl.DateTimeFormat(locale(), { day: '2-digit', month: 'short', year: 'numeric' }).format(toDate(ymd));

    /* -----------------------------------------------------------------------
     * 3. Admission & events
     *    Every item comes from the admin screen "Events & Announcements".
     *    - category "admission": admin ticks where it appears (online / notice / dates)
     *    - category "event":     always shown in Important Dates only
     * --------------------------------------------------------------------- */
    const EVENTS = DATA.events || [];

    /** True when today lies between the item's from and to dates. */
    const isRunningToday = (e) => e.from && today >= toDate(e.from) && (!e.to || today <= toDate(e.to, true));

    /** Whether an item should appear in a given place: 'online' | 'notice' | 'dates'. */
    const appearsIn = (e, place) => (e.category === 'admission' ? !!(e.show && e.show[place]) : place === 'dates');

    /** Where "Apply" goes: the entry's own link, otherwise the common apply address (PORTAL_APPLY_URL, default "#login"). */
    const applyLink = (e) => e.link || (DATA.links && DATA.links.apply) || '#login';

    /** Admission announcements currently shown in the Online Admission box. */
    const liveAdmissions = () => EVENTS.filter((e) => e.category === 'admission' && appearsIn(e, 'online') && isRunningToday(e));

    /** Upcoming / ongoing / completed, always worked out from the dates. */
    const eventState = (e) => {
        if (today < toDate(e.from)) return 'up';
        if (today > toDate(e.to || e.from, true)) return 'done';
        return 'on';
    };

    /* -----------------------------------------------------------------------
     * 4. Header & navigation
     * --------------------------------------------------------------------- */
    function initHeader() {
        const contact = DATA.contact || {};
        if (contact.phones && contact.phones.length) {
            $('topPhone').innerHTML = icon('phone') + contact.phones.map((p) => `<a href="${telLink(p)}">${esc(p)}</a>`).join(' / ');
        }
        if (contact.email) {
            $('topEmail').innerHTML = icon('mail') + `<a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a>`;
        }
        $('navStaffIcon').innerHTML = icon('lock');

        // Mobile menu
        $('menuToggle').addEventListener('click', () => $('mainMenu').classList.toggle('open'));
        $('mainMenu').addEventListener('click', (e) => {
            if (e.target.closest('a') && !e.target.closest('.has-dropdown > a')) $('mainMenu').classList.remove('open');
        });
    }

    function renderHeader() {
        const tx = t();
        $('topLogin').innerHTML = icon('user') + esc(tx.existingRow);
        $('mastAffiliation').textContent = tx.affiliation;
        $('mastAccreditation').textContent = tx.accreditation;
        $('mastYear').textContent = tx.yearLabel + ' ' + DATA.academicYear;

        // OPEN / CLOSED badge next to "Admission" in the menu
        const open = liveAdmissions().length > 0;
        const badge = $('admissionBadge');
        badge.className = open ? 'open' : 'closed';
        badge.textContent = open ? tx.supOpen : tx.supClosed;

        // Faculty & Staff dropdown
        const links = DATA.links || {};
        const external = (url) => (/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : '');
        $('facultyMenu').innerHTML = [
            [tx.mHR, links.humanResource],
            [tx.mAwards, links.facultyAwards],
            [tx.mHol, links.holidayList],
            [tx.mForum, links.facultyForum],
            [tx.mStaff, links.staffLogin]
        ].map(([label, url]) => `<a href="${esc(url)}"${external(url)}>${esc(label)}</a>`).join('');
    }

    /* -----------------------------------------------------------------------
     * 5. Student login
     *    The form posts to the URL set in config/portal.php. Here we only stop
     *    an empty submit and offer the show/hide password toggle.
     * --------------------------------------------------------------------- */
    let passwordVisible = false;

    function initLogin() {
        const form = $('studentLoginForm');
        const user = $('loginUser');
        const pass = $('loginPassword');

        $('loginUserIcon').innerHTML = icon('user');
        $('loginPasswordIcon').innerHTML = icon('lock');
        $('loginSecureIcon').innerHTML = icon('lock');

        $('togglePassword').addEventListener('click', () => {
            passwordVisible = !passwordVisible;
            pass.type = passwordVisible ? 'text' : 'password';
            $('togglePassword').textContent = passwordVisible ? t().lHide : t().lShow;
        });

        form.addEventListener('submit', (e) => {
            const missingUser = !user.value.trim();
            const missingPass = !pass.value;
            user.classList.toggle('bad', missingUser);
            pass.classList.toggle('bad', missingPass);
            if (missingUser || missingPass) {
                e.preventDefault();
                $('loginError').textContent = t().lReq;
                $('loginError').hidden = false;
                (missingUser ? user : pass).focus();
            }
        });

        [user, pass].forEach((input) => input.addEventListener('input', () => {
            input.classList.remove('bad');
            $('loginError').hidden = true;
        }));

        // Any link pointing at #login (Apply in the popup, "Go to login", Existing
        // students …): close every open popup, scroll to the form, focus User ID.
        document.addEventListener('click', (e) => {
            if (!e.target.closest('a[href="#login"]')) return;
            e.preventDefault();
            document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; });
            session.set('portal_popup_seen', '1');   // don't show the admissions popup again this visit
            $('login').scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => user.focus({ preventScroll: true }), 450);
        });
    }

    function renderLogin() {
        const tx = t();
        $('loginUser').placeholder = tx.userPh;
        $('loginPassword').placeholder = tx.passPh;
        $('togglePassword').textContent = passwordVisible ? tx.lHide : tx.lShow;
    }

    /* -----------------------------------------------------------------------
     * 6. Admission popup – shown once per visit while any admission is live
     * --------------------------------------------------------------------- */
    function initAdmissionPopup() {
        const dialog = $('admissionDialog');
        const close = () => { dialog.hidden = true; session.set('portal_popup_seen', '1'); };

        $('admissionDialogClose').addEventListener('click', close);
        dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !dialog.hidden) close(); });

        if (liveAdmissions().length && !session.get('portal_popup_seen')) {
            setTimeout(() => { dialog.hidden = false; $('admissionDialogClose').focus(); }, 900);
        }
    }

    function renderAdmissionPopup() {
        const tx = t();
        $('admissionDialogTitle').textContent = tx.popTitle + ' ' + DATA.academicYear;
        $('admissionDialogIntro').textContent = tx.popSub;
        $('admissionDialogList').innerHTML = liveAdmissions().map((e) => `
            <tr>
                <td><b class="text-navy">${esc(pick(e.text))}</b><br><small class="text-muted">${e.to ? esc(tx.tillDate.replace('{d}', formatDate(e.to))) : ''}</small></td>
                <td class="n"><a class="btn btn-r" href="${esc(applyLink(e))}">${esc(tx.apply)}</a></td>
            </tr>`).join('');
    }

    /* -----------------------------------------------------------------------
     * Online Admission box (left column)
     * --------------------------------------------------------------------- */
    function renderAdmissionBox() {
        const tx = t();
        const live = liveAdmissions();
        $('admissionYear').textContent = DATA.academicYear;

        if (!live.length) {
            $('admissionList').innerHTML = `<div class="it adm-closed">${icon('info')}<span>${esc(tx.admClosed)}</span></div>`;
            return;
        }
        $('admissionList').innerHTML = live.map((e) => {
            const level = e.level || 'all';
            const inner = `<span class="lv lv-${level}">${esc(tx['lvs_' + level])}</span>`
                + `<span><b>${esc(pick(e.text))}</b>${e.to ? `<span class="tag on">${esc(tx.tillDate.replace('{d}', formatDate(e.to)))}</span>` : ''}</span>`;
            return `<a class="it" href="${esc(applyLink(e))}">${inner}</a>`;
        }).join('');
    }

    /* -----------------------------------------------------------------------
     * 7. Notice board
     *    - Board: notices from the latest N dates that have notices
     *      (pinned ones always), scrolling when there are more than "show".
     *    - Status line: "No new notice today" / "2 new notices today".
     *    - Archive picker: notices of any past date (fetched from the server).
     *    - "View all notices": every notice grouped by date in a dialog.
     * --------------------------------------------------------------------- */
    const BOARD = Object.assign({ show: 3, maxDates: 4, newDays: 3, scrollSecondsPerNotice: 3, archiveUrl: '' }, DATA.noticeBoard || {});
    let archive = null;        // { date, items } while the archive picker is in use
    let allNotices = [];       // full list used by the "View all" dialog

    /** Admission announcements that admin ticked for the Notice Board. */
    function admissionNotices() {
        const tx = t();
        return EVENTS
            .filter((e) => e.category === 'admission' && appearsIn(e, 'notice') && (e.noticeDate || e.from) <= todayYmd)
            .map((e) => ({
                date: e.noticeDate || e.from,
                pinned: !!e.pinned,
                link: e.link || '',
                text: pick(e.text) + (e.to ? tx.autoLast.replace('{d}', formatDate(e.to)) : '')
            }));
    }

    /** One <li> on the board; badges = NEW / TODAY labels. */
    function noticeItem(n, withBadges) {
        const tx = t();
        const d = toDate(n.date);
        const ageDays = Math.round((today - d) / 864e5);
        let badge = '';
        if (withBadges) {
            if (n.date === todayYmd) badge = `<span class="tday">${esc(tx.todayTag)}</span>`;
            else if (ageDays >= 0 && ageDays <= BOARD.newDays) badge = `<span class="new">${esc(tx.isNew)}</span>`;
        }
        const text = esc(pick(n.text));
        const month = new Intl.DateTimeFormat(locale(), { month: 'short' }).format(d);
        return `<li class="${n.date === todayYmd ? 'today' : ''}">`
            + `<div class="dt"><b>${esc(month)}</b><span>${d.getDate()}</span></div>`
            + `<p>${badge}${n.link ? `<a href="${esc(n.link)}" target="_blank" rel="noopener">${text}</a>` : text}</p></li>`;
    }

    function renderNotices() {
        if (archive) return renderArchive();
        const tx = t();

        const list = admissionNotices().concat(DATA.notices || [])
            .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || String(b.date).localeCompare(String(a.date)));
        allNotices = list;

        // Status line for today
        const countToday = list.filter((n) => n.date === todayYmd).length;
        const status = $('noticeStatus');
        const message = countToday === 0 ? tx.nbNone : countToday === 1 ? tx.nbYes1 : tx.nbYes;
        status.className = 'nbs ' + (countToday ? 'yes' : 'none');
        status.innerHTML = icon(countToday ? 'bell' : 'info') + '<span>' + esc(message.replace('{d}', formatDate(todayYmd)).replace('{n}', countToday)) + '</span>';

        // Board = latest N dates that have notices (+ pinned)
        const latestDates = [...new Set(list.map((n) => n.date))].sort().reverse().slice(0, BOARD.maxDates);
        const board = list.filter((n) => n.pinned || latestDates.includes(n.date));
        $('noticeList').innerHTML = board.map((n) => noticeItem(n, true)).join('') || `<li><p class="text-muted">${esc(tx.nbEmpty)}</p></li>`;

        // Ticker under the menu bar
        $('ticker').innerHTML = list.slice(0, 6).map((n) => `<span>${esc(pick(n.text))}</span>`).join('');

        $('noticeViewAll').textContent = tx.nbAllTxt;
        $('noticeViewAll').parentElement.hidden = list.length === 0;
        startNoticeScroll(board.length);
    }

    /** Height of the first `show` notices – the visible window of the board. */
    function boardWindowHeight() {
        return [...$('noticeList').children].slice(0, BOARD.show).reduce((h, li) => h + li.offsetHeight, 0);
    }

    /** Continuous upward scroll (CSS animation over a duplicated list). */
    function startNoticeScroll(count) {
        const viewport = $('noticeViewport');
        const list = $('noticeList');
        list.classList.remove('scroll');
        list.style.animationDuration = '';
        list.querySelectorAll('li.dup').forEach((li) => li.remove());
        viewport.classList.remove('all');
        viewport.style.height = boardWindowHeight() + 'px';

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (count <= BOARD.show || !BOARD.scrollSecondsPerNotice || reduceMotion) return;

        [...list.children].forEach((li) => {
            const copy = li.cloneNode(true);
            copy.classList.add('dup');
            copy.setAttribute('aria-hidden', 'true');
            list.appendChild(copy);
        });
        list.style.animationDuration = (count * BOARD.scrollSecondsPerNotice) + 's';
        list.classList.add('scroll');
    }

    function renderArchive() {
        const tx = t();
        const status = $('noticeStatus');
        status.className = 'nbs arch';
        status.innerHTML = icon('cal')
            + `<span>${esc((archive.items.length ? tx.nbArch : tx.nbArchNone).replace('{d}', formatDate(archive.date)))}</span>`
            + `<a id="noticeBack">${esc(tx.nbBack)}</a>`;
        $('noticeBack').addEventListener('click', closeArchive);

        $('noticeList').classList.remove('scroll');
        $('noticeList').innerHTML = archive.items.map((n) => noticeItem(n, false)).join('');
        $('noticeViewport').classList.add('all');
        $('noticeViewport').style.height = '';
        $('noticeViewAll').parentElement.hidden = true;
    }

    function closeArchive() {
        archive = null;
        $('noticeDate').value = '';
        renderNotices();
    }

    /** Loads notices of one date from the server (falls back to the notices already on the page). */
    function openArchive(date) {
        if (!date) return closeArchive();
        const show = (items) => { archive = { date, items }; renderNotices(); };
        const local = () => (DATA.notices || []).filter((n) => n.date === date);

        if (!BOARD.archiveUrl) return show(local());
        fetch(BOARD.archiveUrl + '?date=' + encodeURIComponent(date), { headers: { Accept: 'application/json' }, credentials: 'same-origin' })
            .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
            .then((items) => show(Array.isArray(items) ? items : []))
            .catch(() => show(local()));
    }

    function openAllNoticesDialog() {
        const tx = t();
        const byDate = {};
        allNotices.forEach((n) => { (byDate[n.date] = byDate[n.date] || []).push(n); });
        $('allNoticesTitle').textContent = tx.nbAllTitle;
        $('allNoticesList').innerHTML = Object.keys(byDate).sort().reverse().map((d) =>
            `<div class="anh">${esc(formatDate(d))}${d === todayYmd ? ` <span class="tday">${esc(tx.todayTag)}</span>` : ''}</div>`
            + `<ul class="nb">${byDate[d].map((n) => noticeItem(n, true)).join('')}</ul>`
        ).join('') || `<p class="text-muted" style="padding:14px">${esc(tx.nbEmpty)}</p>`;
        $('allNoticesDialog').hidden = false;
        $('allNoticesClose').focus();
    }

    function initNotices() {
        $('noticeDateIcon').innerHTML = icon('cal');
        $('noticeDate').max = todayYmd;
        $('noticeDate').addEventListener('change', (e) => openArchive(e.target.value));

        const dialog = $('allNoticesDialog');
        const close = () => { dialog.hidden = true; };
        $('allNoticesClose').addEventListener('click', close);
        dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

        // Clicking the board (not a link inside it) opens the full list
        $('noticeViewport').addEventListener('click', (e) => {
            if (archive || e.target.closest('a')) return;
            openAllNoticesDialog();
        });
        $('noticeViewAll').addEventListener('click', openAllNoticesDialog);
        window.addEventListener('resize', () => { if (!archive) $('noticeViewport').style.height = boardWindowHeight() + 'px'; });
    }

    /* -----------------------------------------------------------------------
     * 8. Important dates
     *    Ongoing first, then upcoming, completed last. Four rows by default;
     *    "View all dates" expands; the date picker shows any single day.
     * --------------------------------------------------------------------- */
    const DATES_VISIBLE = 4;
    let datesLevel = 'all';    // all | jr | sr | pg
    let datesDay = '';         // YYYY-MM-DD chosen in the picker
    let datesExpanded = false;

    const levelName = (level) => t()['cl_' + level] || level;
    const dateRange = (e) => (e.to && e.to !== e.from ? formatDate(e.from) + ' – ' + formatDate(e.to) : formatDate(e.from));

    function renderDates() {
        const tx = t();
        $('datesFilter').innerHTML = ['all', 'jr', 'sr', 'pg'].map((lv) =>
            `<button type="button" data-level="${lv}" class="${datesLevel === lv ? 'on' : ''}">${esc(lv === 'all' ? tx.dtAll : levelName(lv))}</button>`
        ).join('');

        const order = { on: 0, up: 1, done: 2 };
        const rows = EVENTS
            .filter((e) => e.from && appearsIn(e, 'dates'))
            .filter((e) => datesLevel === 'all' || (e.level || 'all') === datesLevel || (e.level || 'all') === 'all')
            .sort((a, b) => {
                const sa = eventState(a), sb = eventState(b);
                if (order[sa] !== order[sb]) return order[sa] - order[sb];
                return sa === 'done' ? b.from.localeCompare(a.from) : a.from.localeCompare(b.from);
            });

        let visible;
        const status = $('datesStatus');
        if (datesDay) {
            visible = rows.filter((e) => e.from <= datesDay && (e.to || e.from) >= datesDay);
            status.hidden = false;
            status.innerHTML = icon('cal')
                + `<span>${esc((visible.length ? tx.dtOn : tx.dtOnNone).replace('{d}', formatDate(datesDay)))}</span>`
                + `<a id="datesBack">${esc(tx.nbBack)}</a>`;
            $('datesBack').addEventListener('click', () => { datesDay = ''; $('datesDate').value = ''; renderDates(); });
            $('datesMoreWrap').hidden = true;
            $('datesTableWrap').classList.add('exp');
        } else {
            status.hidden = true;
            visible = datesExpanded ? rows : rows.slice(0, DATES_VISIBLE);
            $('datesMoreWrap').hidden = rows.length <= DATES_VISIBLE;
            $('datesMore').textContent = datesExpanded ? tx.nbLess : tx.dtMore.replace('{n}', rows.length);
            $('datesTableWrap').classList.toggle('exp', datesExpanded);
        }

        const stateTag = (s) => (s === 'on' ? `<span class="tag on">${esc(tx.evOn)}</span>`
            : s === 'up' ? `<span class="tag soon">${esc(tx.evUp)}</span>`
            : `<span class="tag cl">${esc(tx.evDone)}</span>`);

        $('datesBody').innerHTML = visible.map((e) => {
            const level = e.level || 'all';
            const state = eventState(e);
            return `<tr class="ev-${state}${e.category === 'admission' ? ' ev-adm' : ''}">`
                + `<td><span class="clb cl-${level}">${esc(levelName(level))}</span></td>`
                + `<td>${esc(pick(e.text))}</td>`
                + `<td class="nowrap">${esc(dateRange(e))}</td>`
                + `<td>${stateTag(state)}</td></tr>`;
        }).join('') || `<tr><td colspan="4" class="empty">${esc(datesDay ? tx.dtOnNone.replace('{d}', formatDate(datesDay)) : tx.dtNone)}</td></tr>`;
    }

    function initDates() {
        $('datesDateIcon').innerHTML = icon('cal');
        $('datesFilter').addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (!btn) return;
            datesLevel = btn.dataset.level;
            datesExpanded = false;
            renderDates();
        });
        $('datesDate').addEventListener('change', (e) => { datesDay = e.target.value; renderDates(); });
        $('datesMore').addEventListener('click', () => {
            datesExpanded = !datesExpanded;
            renderDates();
            if (!datesExpanded) $('dates').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    }

    /* -----------------------------------------------------------------------
     * 9. Help desk – choose section, then course, to see whom to contact
     * --------------------------------------------------------------------- */
    let helpSection = '';      // aided | unaided | other
    let helpOption = '';       // index inside that section

    function renderHelpDesk() {
        const tx = t();
        const desk = DATA.helpDesk || { sections: {}, contacts: {} };
        const sections = [['aided', tx.hdAided], ['unaided', tx.hdUnaided], ['other', tx.hdOther]];
        const options = helpSection ? (desk.sections[helpSection] || []) : [];

        $('helpDeskBody').innerHTML = `
            <p class="hdi">${esc(tx.hdIntro)}</p>
            <span class="hl">${esc(tx.hdSec)}</span>
            <div class="seg3" id="helpSections">${sections.map(([key, label]) =>
                `<button type="button" data-section="${key}" class="${helpSection === key ? 'on' : ''}">${esc(label)}</button>`).join('')}</div>
            <label class="hl" for="helpCourse">${esc(tx.hdCourse)}</label>
            <select id="helpCourse" ${helpSection ? '' : 'disabled'}>
                <option value="">${esc(tx.hdPick)}</option>
                ${options.map((o, i) => `<option value="${i}" ${String(i) === helpOption ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}
            </select>
            <div id="helpContact"></div>
            ${DATA.images && DATA.images.helpDeskChart ? `<a class="hchart" href="#" id="helpChart">${icon('file')}${esc(tx.hdChart)}</a>` : ''}`;

        $('helpSections').addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (!btn) return;
            helpSection = btn.dataset.section;
            helpOption = '';
            renderHelpDesk();
            $('helpCourse').focus();
        });
        $('helpCourse').addEventListener('change', (e) => { helpOption = e.target.value; renderHelpContact(); });
        if ($('helpChart')) {
            $('helpChart').addEventListener('click', (e) => {
                e.preventDefault();
                $('lightboxImage').src = DATA.images.helpDeskChart;
                $('lightbox').classList.add('on');
            });
        }
        renderHelpContact();
    }

    function renderHelpContact() {
        const tx = t();
        const desk = DATA.helpDesk || { sections: {}, contacts: {} };
        const box = $('helpContact');
        if (!helpSection || helpOption === '') { box.innerHTML = ''; return; }

        const option = desk.sections[helpSection][Number(helpOption)];
        const person = desk.contacts[option.contact] || {};
        const row = (ic, label, value) => `<div class="hrow">${icon(ic)}<span><small>${esc(label)}</small>${value}</span></div>`;

        let html = `<div class="hcard"><div class="hct">${esc(option.label)}</div>`;
        if (person.name) html += row('user', tx.hdPerson, `<b>${esc(person.name)}</b>`);
        if (person.counter) html += row('pin', tx.hdCounter, esc(person.counter));
        if (person.phone) html += row('phone', tx.hdPhone, `<a href="${telLink(person.phone)}">${esc(person.phone)}</a>`);
        if (person.email) html += row('mail', tx.hdEmail, `<a href="mailto:${esc(person.email)}">${esc(person.email)}</a>`);
        if (!person.phone && !person.email) {
            const phones = (DATA.contact && DATA.contact.phones) || [];
            html += `<div class="hfb">${esc(tx.hdFallback)}<br>${phones.map((p) => `<a href="${telLink(p)}">${esc(p)}</a>`).join(' / ')}</div>`;
        }
        if (desk.timing) html += row('clock', tx.hdTime, esc(desk.timing));
        box.innerHTML = html + '</div>';
    }

    /* -----------------------------------------------------------------------
     * 10. Admission process – category cards and the step-by-step dialog
     * --------------------------------------------------------------------- */
    let openGuide = '';

    function renderProcessCards() {
        const tx = t();
        const cards = [
            ['fyjc', '11', tx.o11, tx.o11tag, true],
            ['fy', 'FY', tx.oFY, tx.oFYtag, true],
            ['pg', 'PG', tx.oPG, tx.oPGtag, true],
            ['existing', icon('user'), tx.tabOld, tx.existingSub, false]
        ];
        $('processCards').innerHTML = cards.map(([key, badge, title, sub, isNew]) =>
            `<button type="button" class="pc${isNew ? '' : ' ex'}" data-guide="${key}">`
            + `<span class="lv">${badge}</span>`
            + `<span class="pt"><small>${isNew ? esc(tx.procNew) : '&nbsp;'}</small><b>${esc(title)}</b><em>${esc(sub)}</em></span>`
            + `<span class="pv">${esc(tx.procView)} →</span></button>`
        ).join('');
        if (openGuide) showGuide(openGuide);
    }

    /** Opens the dialog for one category: fyjc | fy | pg | existing. */
    function showGuide(key) {
        openGuide = key;
        const tx = t();
        const titles = { fyjc: tx.o11, fy: tx.oFY, pg: tx.oPG, existing: tx.tabOld };
        $('guideTitle').textContent = tx.procTitle + ' – ' + titles[key];
        $('guideSteps').innerHTML = ((STEPS[lang] || STEPS.en)[key] || [])
            .map(([title, detail]) => `<li><b>${esc(title)}</b><span>${esc(detail)}</span></li>`).join('');

        let action;
        if (key === 'existing') {
            action = `<a class="btn btn-n" href="#login" data-close>${esc(tx.procGoLogin)} →</a>`;
        } else {
            const live = liveAdmissions().find((e) => e.group === key);
            const notOpen = { fyjc: tx.res10, fy: tx.res12, pg: tx.resG }[key] || tx.admClosedShort;
            action = live
                ? `<a class="btn btn-r" href="${esc(applyLink(live))}">${esc(tx.apply)} →</a>`
                : `<span class="tag soon tag-lg">${esc(notOpen)}</span>`;
        }
        $('guideActions').innerHTML = action + `<button type="button" class="btn btn-o" data-close>${esc(tx.procClose)}</button>`;
        $('guideDialog').hidden = false;
        $('guideClose').focus();
    }

    function initProcess() {
        const dialog = $('guideDialog');
        const close = () => { dialog.hidden = true; openGuide = ''; };
        $('processCards').addEventListener('click', (e) => {
            const card = e.target.closest('.pc');
            if (card) showGuide(card.dataset.guide);
        });
        $('guideClose').addEventListener('click', close);
        dialog.addEventListener('click', (e) => { if (e.target === dialog || e.target.closest('[data-close]')) close(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    }

    /* -----------------------------------------------------------------------
     * 11. Fee structure
     *     Section tabs → course groups (collapsed, with fee range) → classes.
     *     The search box opens matching rows directly.
     * --------------------------------------------------------------------- */
    const FEES = DATA.fees || [];          // [{ category, groups: [{ name, rows: [{ name, open, reserved, freeship }] }] }]
    let feeCategory = '';
    const openFeeGroups = new Set();

    function feeRange(rows) {
        const values = rows.map((r) => r.open);
        const lo = Math.min(...values), hi = Math.max(...values);
        return lo === hi ? rupees(lo) : rupees(lo) + ' – ' + rupees(hi);
    }

    function renderFees() {
        const tx = t();
        const query = $('feeSearch').value.trim().toLowerCase();
        const wrap = $('feeTableWrap');

        $('feeHint').textContent = tx.fPick;
        $('feeNote').textContent = pick(DATA.feeNote);
        $('feeSearch').placeholder = tx.search;

        if (!feeCategory && !query) {
            wrap.classList.remove('open');
            $('feeBody').innerHTML = '';
            $('feeHint').hidden = false;
            return;
        }
        $('feeHint').hidden = true;
        wrap.classList.add('open');

        const words = query.split(/\s+/).filter(Boolean);
        const categories = query ? FEES : FEES.filter((c) => c.category === feeCategory);
        let html = '';

        categories.forEach((cat) => cat.groups.forEach((group) => {
            const rows = query
                ? group.rows.filter((r) => words.every((w) => (cat.category + ' ' + group.name + ' ' + r.name).toLowerCase().includes(w)))
                : group.rows;
            if (!rows.length) return;

            const key = cat.category + '|' + group.name;
            const isOpen = !!query || openFeeGroups.has(key);
            html += `<tr class="g${isOpen ? ' op' : ''}" data-group="${esc(key)}" tabindex="0" role="button" aria-expanded="${isOpen}"><td colspan="4">`
                + `<div class="gh"><span><span class="chev">▸</span>${esc(query ? cat.category + ' › ' + group.name : group.name)} `
                + `<span class="cnt">${rows.length} ${esc(tx.fClasses)}</span></span>`
                + (isOpen ? '' : `<span class="rg"><small>${esc(tx.fFrom)}</small> ${feeRange(rows)}</span>`)
                + '</div></td></tr>';
            if (isOpen) {
                html += rows.map((r) => `<tr class="fr"><td>${esc(r.name)}</td><td class="n">${rupees(r.open)}</td><td class="n">${rupees(r.reserved)}</td><td class="n">${rupees(r.freeship)}</td></tr>`).join('');
            }
        }));

        $('feeBody').innerHTML = html || `<tr><td colspan="4" class="empty">${esc(tx.noMatch)}</td></tr>`;
    }

    function initFees() {
        $('feeSearchIcon').innerHTML = icon('search');
        $('feeYear').textContent = DATA.academicYear;
        $('feeTabs').innerHTML = FEES.map((c) => `<button type="button" data-category="${esc(c.category)}">${esc(c.category)}</button>`).join('');

        $('feeTabs').addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (!btn) return;
            feeCategory = feeCategory === btn.dataset.category ? '' : btn.dataset.category;
            openFeeGroups.clear();
            $('feeSearch').value = '';
            [...$('feeTabs').children].forEach((b) => b.classList.toggle('on', b.dataset.category === feeCategory));
            renderFees();
        });
        $('feeSearch').addEventListener('input', renderFees);
        $('feeBody').addEventListener('click', (e) => {
            const row = e.target.closest('tr.g');
            if (!row || $('feeSearch').value.trim()) return;
            const key = row.dataset.group;
            if (openFeeGroups.has(key)) openFeeGroups.delete(key); else openFeeGroups.add(key);
            renderFees();
        });
        $('feeBody').addEventListener('keydown', (e) => {
            if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('tr.g')) {
                e.preventDefault();
                e.target.closest('tr.g').click();
            }
        });
    }

    /* -----------------------------------------------------------------------
     * 12. Static content – instructions, documents, FAQ, footer
     * --------------------------------------------------------------------- */
    function renderStaticContent() {
        const tx = t();
        $('instructionList').innerHTML = tx.instructions.map((x) => `<li>${esc(x)}</li>`).join('');
        $('documentList').innerHTML = tx.docs.map((x) => `<li>${esc(x)}</li>`).join('');
        $('faqList').innerHTML = tx.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');

        $('footerLinks').innerHTML = [
            [tx.procTitle, '#process'], [tx.feesTitle, '#fees'], [tx.datesTitle, '#dates'],
            [tx.docsReq, '#instructions'], [tx.faqTitle, '#faq']
        ].map(([label, href]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('');
    }

    function initLightbox() {
        const box = $('lightbox');
        box.addEventListener('click', () => box.classList.remove('on'));
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') box.classList.remove('on'); });
    }

    /* -----------------------------------------------------------------------
     * 13. Render & start-up
     * --------------------------------------------------------------------- */
    function render() {
        const tx = t();
        document.documentElement.lang = lang;
        [...$('languageSwitch').children].forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));

        // Simple labels: any element with data-t="key" gets that text
        document.querySelectorAll('[data-t]').forEach((el) => {
            const value = tx[el.dataset.t];
            if (value !== undefined) el.textContent = value;
        });

        renderHeader();
        renderLogin();
        renderAdmissionBox();
        renderAdmissionPopup();
        renderNotices();
        renderDates();
        renderHelpDesk();
        renderProcessCards();
        renderFees();
        renderStaticContent();
    }

    function init() {
        initHeader();
        initLogin();
        initNotices();
        initDates();
        initProcess();
        initFees();
        initLightbox();

        $('languageSwitch').addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (!btn) return;
            lang = btn.dataset.lang;
            storage.set('portal_lang', lang);
            render();
        });

        render();
        initAdmissionPopup();
    }

    document.addEventListener('DOMContentLoaded', init);
})();
