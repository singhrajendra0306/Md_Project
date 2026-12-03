/* ========================================================================
 MD College Admission Portal - PAGE LOGIC   (developers only)
 Builds the page from settings.js + texts.js: language switch, menu, ticker,
 notice board + archive, important dates, fee table + search, popups, login form.
 Normally nobody needs to edit this file.
 Laravel: becomes public/js/portal.js
======================================================================== */

(function(){
  const $ = id => document.getElementById(id);
  const C = CONFIG, L = C.links, F = C.loginForm;
  // Where "Apply" goes: the entry's own link, otherwise the general apply link in settings.js (links.apply)
  const applyLink = e => e.link || L.apply || "#login";
  const esc = s => String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const inr = n => n === 0 ? "—" : "₹" + Number(n).toLocaleString("en-IN");
  const tel = p => "tel:" + p.replace(/[^0-9+]/g, "");
  const store = { get(k){ try{return localStorage.getItem(k)}catch(e){return null} }, set(k,v){ try{localStorage.setItem(k,v)}catch(e){} } };
  let lang = store.get("mdc_lang") || C.defaultLang; if (!T[lang]) lang = "en";
  const loc = () => lang === "en" ? "en-IN" : lang + "-IN";
  const fmt = d => new Intl.DateTimeFormat(loc(), {day:"2-digit", month:"short", year:"numeric"}).format(new Date(d + "T00:00:00"));

  // ---- Admission classes (controlled by admin) ----
  const today = new Date(); today.setHours(0,0,0,0);
  let EVS = (C.events && C.events.items) || [];
  const tx = v => v == null ? "" : typeof v === "string" ? v : (v[lang] || v.en || "");
  const dOf = (x, end) => new Date(x + (end ? "T23:59:59" : "T00:00:00"));
  const inWindow = e => e.from && today >= dOf(e.from) && (!e.to || today <= dOf(e.to, true));
  const shows = (e, where) => e.category === "admission" ? !!(e.show && e.show[where]) : where === "dates";
  const openList = () => EVS.filter(e => e.active !== false && e.category === "admission" && shows(e, "online") && inWindow(e));
  const anyOpen = () => openList().length > 0;
  const RES = { fyjc:"res10", fy:"res12", pg:"resG" };

  // ---- Static ----
  $("logo").src = C.images.logo; $("homeLink").href = L.home;
  $("staff").href = L.staffLogin;
  $("navStaff").href = L.staffLogin; $("icStaff").innerHTML = ic("lock");
  $("fL").textContent = C.footerLeft; $("fR").textContent = C.footerRight;
  $("iu").innerHTML = ic("user"); $("ip").innerHTML = ic("lock"); $("isec").innerHTML = ic("lock"); $("isr").innerHTML = ic("search");
  $("pay").innerHTML = C.payModes.map(m => `<em>${esc(m)}</em>`).join(" ");
  if (C.contact.phones.length) $("uPhone").innerHTML = ic("phone") + C.contact.phones.map(p => `<a href="${tel(p)}">${esc(p)}</a>`).join(" / ");
  if (C.contact.email) $("uMail").innerHTML = ic("mail") + `<a href="mailto:${esc(C.contact.email)}">${esc(C.contact.email)}</a>`;
  $("burger").onclick = () => $("menu").classList.toggle("open");
  $("menu").addEventListener("click", e => { if (e.target.closest("a") && !e.target.closest('a[href="#admission"]')) $("menu").classList.remove("open"); });

  // ---- Login form ----
  const form = $("lf"), u = $("u"), pw = $("pw");
  form.action = F.action; form.method = F.method || "post"; u.name = F.userField; pw.name = F.passField;
  if (F.csrfField) { $("csrf").name = F.csrfField; $("csrf").value = F.csrfToken; } else $("csrf").remove();
  $("forgot").href = F.forgotUrl;
  let shown = false;
  $("eye").onclick = () => { shown = !shown; pw.type = shown ? "text" : "password"; $("eye").textContent = shown ? T[lang].lHide : T[lang].lShow; };
  form.addEventListener("submit", e => {
    const bad = [!u.value.trim(), !pw.value]; u.classList.toggle("bad", bad[0]); pw.classList.toggle("bad", bad[1]);
    if (bad[0] || bad[1]) { e.preventDefault(); $("lerr").textContent = T[lang].lReq; $("lerr").hidden = false; (bad[0] ? u : pw).focus(); }
  });
  [u, pw].forEach(x => x.addEventListener("input", () => { x.classList.remove("bad"); $("lerr").hidden = true; }));
  // Any link to #login (popup Apply, "Go to login", Existing students): close every popup, scroll to the login box, focus User ID
  document.addEventListener("click", e => { const a = e.target.closest('a[href="#login"]'); if (!a) return; e.preventDefault(); document.querySelectorAll(".modal").forEach(m => { m.hidden = true; }); try{ sessionStorage.setItem("mdc_pop","1"); }catch(err){} $("login").scrollIntoView({behavior:"smooth", block:"center"}); setTimeout(() => u.focus({preventScroll:true}), 450); });

  // ---- Popup ----
  const modal = $("modal");
  const openM = () => { modal.hidden = false; $("mx").focus(); };
  const closeM = () => { modal.hidden = true; try{ sessionStorage.setItem("mdc_pop","1"); }catch(e){} };
  $("mx").onclick = closeM; modal.addEventListener("click", e => { if (e.target === modal) closeM(); });
  addEventListener("keydown", e => { if (e.key === "Escape") { closeM(); $("lb").classList.remove("on"); } });
  document.addEventListener("click", e => { const a = e.target.closest('a[href="#apply"]'); if (!a) return; e.preventDefault(); if (anyOpen()) openM(); else $("admission").scrollIntoView({behavior:"smooth"}); });

  // ---- Fees (compact: section → group → classes) ----
  const cats = Object.keys(C.fees); let cat = "";
  const openG = new Set();
  $("ftabs").innerHTML = cats.map(c => `<button data-c="${esc(c)}">${esc(c)}</button>`).join("");
  $("ftabs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
    cat = (cat === b.dataset.c) ? "" : b.dataset.c; openG.clear(); $("q").value = "";
    [...$("ftabs").children].forEach(x => x.classList.toggle("on", x.dataset.c === cat)); fees(); });
  $("q").addEventListener("input", fees);
  $("fb").addEventListener("click", e => { const r = e.target.closest("tr.g"); if (!r || $("q").value.trim()) return;
    const k = r.dataset.g; openG.has(k) ? openG.delete(k) : openG.add(k); fees(); });
  $("fb").addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.closest("tr.g")) { e.preventDefault(); e.target.closest("tr.g").click(); } });
  function groups(c){ const out = []; let g = null;
    C.fees[c].forEach(r => { if (typeof r === "string") { g = { name: r.slice(1), rows: [] }; out.push(g); } else if (g) g.rows.push(r); });
    return out; }
  function range(rows){ const v = rows.map(r => r[1]); const lo = Math.min(...v), hi = Math.max(...v); return lo === hi ? inr(lo) : inr(lo) + " – " + inr(hi); }
  function fees(){
    const t = T[lang], q = $("q").value.trim().toLowerCase();
    const wrap = $("fwrap");
    if (!cat && !q) { wrap.classList.remove("open"); $("fb").innerHTML = ""; $("fhint").hidden = false; return; }
    $("fhint").hidden = true; wrap.classList.add("open");
    let html = "";
    (q ? cats : [cat]).forEach(c => groups(c).forEach(g => {
      const rows = q ? g.rows.filter(r => q.split(/\s+/).every(w => (c + " " + g.name + " " + r[0]).toLowerCase().includes(w))) : g.rows;
      if (!rows.length) return;
      const key = c + "|" + g.name, isOpen = q || openG.has(key);
      html += `<tr class="g${isOpen ? " op" : ""}" data-g="${esc(key)}" tabindex="0" role="button" aria-expanded="${isOpen}"><td colspan="4"><div class="gh"><span><span class="chev">▸</span>${esc(q ? c + " › " + g.name : g.name)} <span class="cnt">${rows.length} ${esc(t.fClasses)}</span></span>${isOpen ? "" : `<span class="rg"><small>${esc(t.fFrom)}</small> ${range(rows)}</span>`}</div></td></tr>`;
      if (isOpen) html += rows.map(r => `<tr class="fr"><td>${esc(r[0])}</td><td class="n">${inr(r[1])}</td><td class="n">${inr(r[2])}</td><td class="n">${inr(r[3])}</td></tr>`).join("");
    }));
    $("fb").innerHTML = html || `<tr><td colspan="4" style="text-align:center;color:var(--muted)">${esc(t.noMatch)}</td></tr>`;
  }

  // ---- Process guide popup ----
  let curProc = "fyjc";
  function openProc(k){
    curProc = k; const t = T[lang], P = PROC[lang];
    const names = { fyjc:t.o11, fy:t.oFY, pg:t.oPG, existing:t.tabOld };
    $("pTitle").textContent = t.procTitle + " – " + names[k];
    $("pSteps").innerHTML = P[k].map(st => `<li><b>${esc(st[0])}</b><span>${esc(st[1])}</span></li>`).join("");
    let act = "";
    if (k === "existing") act = `<a class="btn btn-n" href="#login" data-close>${esc(t.procGoLogin)} →</a>`;
    else { const c = openList().find(x => x.group === k);
      act = c ? `<a class="btn btn-r" href="${esc(applyLink(c))}">${esc(t.apply)} →</a>` : `<span class="tag soon" style="font-size:13px;padding:6px 10px">${esc(t[RES[k]] || t.admClosedShort)}</span>`; }
    $("pAct").innerHTML = act + `<button type="button" class="btn btn-o" id="pClose2">${esc(t.procClose)}</button>`;
    $("pClose2").onclick = closeProc;
    $("pmodal").hidden = false; $("px").focus();
  }
  const closeProc = () => { $("pmodal").hidden = true; };
  $("px").onclick = closeProc;
  $("pmodal").addEventListener("click", e => { if (e.target === $("pmodal") || e.target.closest("[data-close]")) closeProc(); });
  addEventListener("keydown", e => { if (e.key === "Escape") closeProc(); });
  $("pcards").addEventListener("click", e => { const b = e.target.closest(".pc"); if (b) openProc(b.dataset.k); });

  // ---- Help desk finder ----
  let hdSec = "", hdOpt = "";
  function renderHelp(t){
    const H = C.helpdesk, ct = C.contact;
    const secs = [["aided",t.hdAided],["unaided",t.hdUnaided],["other",t.hdOther]];
    $("hdBody").innerHTML = `<p class="hdi">${esc(t.hdIntro)}</p>
      <label class="hl" for="hs">${esc(t.hdSec)}</label>
      <div class="seg3" id="hs">${secs.map(x => `<button type="button" data-s="${x[0]}" class="${hdSec===x[0]?"on":""}">${esc(x[1])}</button>`).join("")}</div>
      <label class="hl" for="hc">${esc(t.hdCourse)}</label>
      <select id="hc" ${hdSec ? "" : "disabled"}><option value="">${esc(t.hdPick)}</option>${hdSec ? H.sections[hdSec].map((o,i) => `<option value="${i}" ${String(i)===hdOpt?"selected":""}>${esc(o[0])}</option>`).join("") : ""}</select>
      <div id="hr"></div>
      <a class="hchart" href="#" id="hchart">${ic("file")}${esc(t.hdChart)}</a>`;
    $("hs").onclick = e => { const b = e.target.closest("button"); if (!b) return; hdSec = b.dataset.s; hdOpt = ""; renderHelp(t); $("hc").focus(); };
    $("hc").onchange = e => { hdOpt = e.target.value; showContact(t); };
    $("hchart").onclick = e => { e.preventDefault(); $("lbi").src = C.images.helpdesk; $("lb").classList.add("on"); };
    showContact(t);
  }
  function showContact(t){
    const H = C.helpdesk, ct = C.contact, box = $("hr");
    if (!hdSec || hdOpt === "") { box.innerHTML = ""; return; }
    const opt = H.sections[hdSec][+hdOpt], c = H.contacts[opt[1]] || {};
    const row = (icn, lbl, val) => `<div class="hrow">${ic(icn)}<span><small>${esc(lbl)}</small>${val}</span></div>`;
    let h = `<div class="hcard"><div class="hct">${esc(opt[0])}</div>`;
    if (c.name) h += row("user", t.hdPerson, `<b>${esc(c.name)}</b>`);
    if (c.counter) h += row("pin", t.hdCounter, esc(c.counter));
    if (c.phone) h += row("phone", t.hdPhone, `<a href="${tel(c.phone)}">${esc(c.phone)}</a>`);
    if (c.email) h += row("mail", t.hdEmail, `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`);
    if (!c.phone && !c.email) h += `<div class="hfb">${esc(t.hdFallback)}<br>${ct.phones.map(p => `<a href="${tel(p)}">${esc(p)}</a>`).join(" / ")}</div>`;
    if (H.timing) h += row("clock", t.hdTime, esc(H.timing));
    box.innerHTML = h + `</div>`;
  }

  // ---- Notice board (latest first, today status, rotation) ----
  const NB = Object.assign({ show:3, maxDates:4, newDays:3, scrollSecondsPerNotice:3 }, C.noticeBoard || {});
  let NOTICES = C.notices || [], ARCH = null, ALL = [];   // ARCH = { date, items }
  const ymd = d => d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
  const todayStr = ymd(today);
  function renderNotices(t){
    if (ARCH) return renderArchive(t);
    const autoN = EVS.filter(e => e.active !== false && e.category === "admission" && shows(e, "notice") && (e.noticeDate || e.from) <= todayStr)
      .map(e => ({ date: e.noticeDate || e.from, pinned: !!e.pinned, link: e.link || "",
        text: tx(e.text) + (e.to ? t.autoLast.replace("{d}", fmt(e.to)) : "") }));
    const list = autoN.concat(NOTICES).slice().sort((a,b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || String(b.date).localeCompare(String(a.date)));
    const nToday = list.filter(n => n.date === todayStr).length, dToday = fmt(todayStr);
    const st = $("nbStatus");
    st.className = "nbs " + (nToday ? "yes" : "none");
    st.innerHTML = ic(nToday ? "bell" : "info") + "<span>" + esc((nToday ? (nToday === 1 ? t.nbYes1 : t.nbYes) : t.nbNone).replace("{d}", dToday).replace("{n}", nToday)) + "</span>";
    ALL = list;
    const dates = [...new Set(list.map(n => n.date))].sort().reverse().slice(0, NB.maxDates);
    const board = list.filter(n => n.pinned || dates.includes(n.date));
    $("nb").innerHTML = board.map(n => {
      const d = new Date(n.date + "T00:00:00"), age = Math.round((today - d) / 864e5);
      const badge = n.date === todayStr ? `<span class="tday">${esc(t.todayTag)}</span>` : (age >= 0 && age <= NB.newDays ? `<span class="new">${esc(t.isNew)}</span>` : "");
      const txt = esc(typeof n.text === "string" ? n.text : (n.text[lang] || n.text.en));
      return `<li class="${n.date === todayStr ? "today" : ""}"><div class="dt"><b>${esc(new Intl.DateTimeFormat(loc(),{month:"short"}).format(d))}</b><span>${d.getDate()}</span></div><p>${badge}${n.link ? `<a href="${esc(n.link)}" target="_blank" rel="noopener">${txt}</a>` : txt}</p></li>`;
    }).join("") || `<li><p style="color:var(--muted)">${esc(t.nbEmpty)}</p></li>`;
    $("ticker").innerHTML = list.slice(0, 6).map(n => `<span>${esc(typeof n.text === "string" ? n.text : (n.text[lang] || n.text.en))}</span>`).join("");
    $("nbAll").textContent = t.nbAllTxt;
    $("nbAll").parentElement.hidden = list.length === 0;
    setupScroll(board.length);
  }
  function noticeLi(n, t, badges){
    const d = new Date(n.date + "T00:00:00"), age = Math.round((today - d) / 864e5);
    const badge = !badges ? "" : n.date === todayStr ? `<span class="tday">${esc(t.todayTag)}</span>` : (age >= 0 && age <= NB.newDays ? `<span class="new">${esc(t.isNew)}</span>` : "");
    const txt = esc(typeof n.text === "string" ? n.text : (n.text[lang] || n.text.en));
    return `<li><div class="dt"><b>${esc(new Intl.DateTimeFormat(loc(),{month:"short"}).format(d))}</b><span>${d.getDate()}</span></div><p>${badge}${n.link ? `<a href="${esc(n.link)}" target="_blank" rel="noopener">${txt}</a>` : txt}</p></li>`;
  }
  function renderArchive(t){
    const st = $("nbStatus"), dTxt = fmt(ARCH.date);
    st.className = "nbs arch";
    st.innerHTML = ic("cal") + `<span>${esc((ARCH.items.length ? t.nbArch : t.nbArchNone).replace("{d}", dTxt))}</span><a id="nbBack">${esc(t.nbBack)}</a>`;
    $("nbBack").onclick = backToLatest;
    $("nb").classList.remove("scroll");
    $("nb").innerHTML = ARCH.items.map(n => noticeLi(n, t, false)).join("");
    const v = $("nbv"); v.classList.add("all"); v.style.height = "";
    $("nbAll").parentElement.hidden = true;
  }
  function backToLatest(){ ARCH = null; $("nbDate").value = ""; renderNotices(T[lang]); }
  function openArchive(date){
    if (!date) return backToLatest();
    const local = () => NOTICES.filter(n => n.date === date);
    const show = items => { ARCH = { date, items }; renderNotices(T[lang]); };
    if (NB.noticesApi) {
      fetch(NB.noticesApi + (NB.noticesApi.includes("?") ? "&" : "?") + "date=" + encodeURIComponent(date), { credentials:"same-origin", headers:{ "Accept":"application/json" } })
        .then(r => r.ok ? r.json() : Promise.reject(r.status))
        .then(d => show(Array.isArray(d) ? d : (d.notices || [])))
        .catch(() => show(local()));
    } else show(local());
  }
  $("nbDate").max = todayStr;
  $("nbDate").addEventListener("change", e => openArchive(e.target.value));
  $("icCal").innerHTML = ic("cal");

  function visibleHeight(){ const li = [...$("nb").children].slice(0, NB.show); return li.reduce((h, x) => h + x.offsetHeight, 0); }
  function setupScroll(count){
    const v = $("nbv"), ul = $("nb");
    ul.classList.remove("scroll"); ul.style.animationDuration = ""; [...ul.querySelectorAll("li.dup")].forEach(x => x.remove());
    v.classList.remove("all"); v.style.height = visibleHeight() + "px";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (count <= NB.show || !NB.scrollSecondsPerNotice || reduce) return;
    [...ul.children].forEach(li => { const c = li.cloneNode(true); c.classList.add("dup"); c.setAttribute("aria-hidden","true"); ul.appendChild(c); });
    ul.style.animationDuration = (count * NB.scrollSecondsPerNotice) + "s";
    ul.classList.add("scroll");
  }
  function openAllNotices(){
    const t = T[lang], groups = {};
    ALL.forEach(n => (groups[n.date] = groups[n.date] || []).push(n));
    $("anTitle").textContent = t.nbAllTitle;
    $("anList").innerHTML = Object.keys(groups).sort().reverse().map(d => `<div class="anh">${esc(fmt(d))}${d === todayStr ? ` <span class="tday">${esc(t.todayTag)}</span>` : ""}</div><ul class="nb">${groups[d].map(n => noticeLi(n, t, true)).join("")}</ul>`).join("") || `<p style="padding:14px;color:var(--muted)">${esc(t.nbEmpty)}</p>`;
    $("anModal").hidden = false; $("anx").focus();
  }
  const closeAll = () => { $("anModal").hidden = true; };
  $("anx").onclick = closeAll;
  $("anModal").addEventListener("click", e => { if (e.target === $("anModal")) closeAll(); });
  addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });
  $("nbv").addEventListener("click", e => { if (ARCH || e.target.closest("a")) return; openAllNotices(); });
  $("nbAll").onclick = openAllNotices;
  addEventListener("resize", () => { if (!ARCH) $("nbv").style.height = visibleHeight() + "px"; });
  if (NB.noticesApi) {
    fetch(NB.noticesApi, { credentials:"same-origin", headers:{ "Accept":"application/json" } })
      .then(r => r.ok ? r.json() : Promise.reject(r.status))
      .then(d => { NOTICES = Array.isArray(d) ? d : (d.notices || []); renderNotices(T[lang]); })
      .catch(() => {});
  }

  // ---- Admission schedule (Important Dates) ----
  let dtCls = "all";
  const evState = e => { const f = dOf(e.from), to = dOf(e.to || e.from, true); return today < f ? "up" : today > to ? "done" : "on"; };
  const clsName = (c, t) => t["cl_" + c] || c;
  const evDate = e => e.to && e.to !== e.from ? fmt(e.from) + " – " + fmt(e.to) : fmt(e.from);
  let dtSel = "", dtExp = false;
  const DT_MAX = 4;
  function renderSchedule(t){
    const ALLROWS = EVS.filter(e => e.active !== false && e.from && shows(e, "dates")).map(e => Object.assign({}, e, { class: e.level || "all" }));
    const classes = ["all","jr","sr","pg"];
    $("dtFilter").innerHTML = classes.map(c => `<button type="button" data-c="${c}" class="${dtCls === c ? "on" : ""}">${esc(c === "all" ? t.dtAll : clsName(c, t))}</button>`).join("");
    let rows = ALLROWS.filter(e => dtCls === "all" || e.class === dtCls || e.class === "all")
      .sort((a, b) => { const o = { on:0, up:1, done:2 }; return o[evState(a)] - o[evState(b)] || (evState(a) === "done" ? b.from.localeCompare(a.from) : a.from.localeCompare(b.from)); });
    const st = $("dtStatus"), more = $("dtMore"), w = $("dtw");
    let shown;
    if (dtSel) {                                     // date picker: everything that runs on that date (incl. completed)
      shown = rows.filter(e => e.from <= dtSel && (e.to || e.from) >= dtSel);
      st.hidden = false;
      st.innerHTML = ic("cal") + `<span>${esc((shown.length ? t.dtOn : t.dtOnNone).replace("{d}", fmt(dtSel)))}</span><a id="dtBack">${esc(t.nbBack)}</a>`;
      $("dtBack").onclick = () => { dtSel = ""; $("dtDate").value = ""; renderSchedule(T[lang]); };
      $("dtMoreWrap").hidden = true; w.classList.add("exp");
    } else {
      st.hidden = true;
      shown = dtExp ? rows : rows.slice(0, DT_MAX);
      $("dtMoreWrap").hidden = rows.length <= DT_MAX;
      more.textContent = dtExp ? t.nbLess : t.dtMore.replace("{n}", rows.length);
      w.classList.toggle("exp", dtExp);
    }
    const stTag = s => s === "on" ? `<span class="tag on">${esc(t.evOn)}</span>` : s === "up" ? `<span class="tag soon">${esc(t.evUp)}</span>` : `<span class="tag cl">${esc(t.evDone)}</span>`;
    $("dt").innerHTML = shown.map(e => { const s2 = evState(e);
      return `<tr class="ev-${s2}${e.category === "admission" ? " ev-adm" : ""}"><td><span class="clb cl-${e.class}">${esc(clsName(e.class, t))}</span></td><td>${esc(tx(e.text))}</td><td style="white-space:nowrap">${esc(evDate(e))}</td><td>${stTag(s2)}</td></tr>`; }).join("")
      || `<tr><td colspan="4" style="text-align:center;color:var(--muted)">${esc(dtSel ? t.dtOnNone.replace("{d}", fmt(dtSel)) : t.dtNone)}</td></tr>`;
  }
  $("dtMore").onclick = () => { dtExp = !dtExp; renderSchedule(T[lang]); if (!dtExp) $("dates").scrollIntoView({ behavior:"smooth", block:"nearest" }); };
  $("dtDate").addEventListener("change", e => { dtSel = e.target.value; renderSchedule(T[lang]); });
  $("icCal2").innerHTML = ic("cal");
  $("dtFilter").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; dtCls = b.dataset.c; dtExp = false; renderSchedule(T[lang]); });
  // ---- Render (language-dependent) ----
  function render(){
    const t = T[lang];
    document.documentElement.lang = lang;
    [...$("lang").children].forEach(b => b.classList.toggle("on", b.dataset.l === lang));
    document.querySelectorAll("[data-t]").forEach(el => { const v = t[el.dataset.t]; if (v !== undefined) el.textContent = v; });
    $("uLogin").innerHTML = ic("user") + esc(t.existingRow);
    $("mAff").textContent = t.chips[4]; $("mNaac").textContent = t.chips[3];
    $("mYear").textContent = t.year; $("admYear").textContent = C.year; $("feeYear").textContent = C.year;
    u.placeholder = t.userPh; pw.placeholder = t.passPh; $("eye").textContent = shown ? t.lHide : t.lShow;
    $("q").placeholder = t.search; $("fhint").textContent = t.fPick; $("fnote").textContent = C.feeNote[lang];

    // Admission list (left) + dropdown — only classes admin has opened
    const ol = openList();
    const existingRow = `<a class="it" href="#login"><span class="lv" style="background:var(--red)">${ic("user")}</span><span><b>${esc(t.existingRow)}</b><small>${esc(t.existingSub)}</small></span></a>`;
    $("admList").innerHTML = (ol.length
      ? ol.map(e => { const inner = `<span class="lv lv-${e.level || "all"}">${esc(t["lvs_" + (e.level || "all")])}</span><span><b>${esc(tx(e.text))}</b>${e.to ? `<span class="tag on">${esc(t.tillDate.replace("{d}", fmt(e.to)))}</span>` : ""}</span>`;
          return `<a class="it" href="${esc(applyLink(e))}">${inner}</a>`; }).join("")
      : `<div class="it adm-closed">${ic("info")}<span>${esc(t.admClosed)}</span></div>`);
    const sup = $("admSup"); sup.className = ol.length ? "open" : "closed"; sup.textContent = ol.length ? t.supOpen : t.supClosed;

    // Faculty & Staff menu
    const ML = C.menuLinks, ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : "";
    $("ddFac").innerHTML = [[t.mHR,ML.hr],[t.mAwards,ML.awards],[t.mHol,ML.holidays],[t.mForum,ML.forum],[t.mStaff,L.staffLogin]]
      .map(x => `<a href="${esc(x[1])}"${ext(x[1])}>${esc(x[0])}</a>`).join("");
    $("navAlumni").href = ML.alumni; if (/^https?:/.test(ML.alumni)) { $("navAlumni").target = "_blank"; $("navAlumni").rel = "noopener"; }

    // Quick links
    const AL = C.admissionLinks || {};
    const ql = [[t.alNotice,AL.notice,1],[t.alProspectus,AL.prospectus,1],[t.alElig,AL.eligibility,1],[t.procTitle,"#process"],[t.feesTitle,"#fees"],[t.datesTitle,"#dates"],[t.docsReq,"#instructions"],
      [t.alMerit,AL.merit,1],[t.alSch,AL.scholarship,1],[t.alRefund,AL.refund,1],[t.alRag,AL.antiragging,1],[t.faqTitle,"#faq"],[t.helpDesk,"#help"],[t.lWeb,L.collegeSite]];

    $("fLinks").innerHTML = ql.filter(q => q[1] && !q[2]).slice(0,5).map(q => `<li><a href="${q[1]}">${esc(q[0])}</a></li>`).join("");

    // Notices + ticker
    renderNotices(t);

    // Dates table
    renderSchedule(t);

    // Help desk
    const ct = C.contact;
    renderHelp(t);
    $("fAddr").innerHTML = `<p><b style="color:#fff">${esc(C.collegeFull)}</b></p><p>${esc(ct.address)}</p>`
      + (ct.phones.length ? `<p>${ct.phones.map(p => `<a href="${tel(p)}">${esc(p)}</a>`).join(" / ")}</p>` : "")
      + `<p><a href="${L.collegeSite}" target="_blank" rel="noopener">${esc(L.collegeSite.replace(/^https?:\/\//,""))}</a></p>`;

    // Process, instructions, docs, FAQ
    // Process cards
    const PC = [["fyjc","11",t.o11,t.o11tag,true],["fy","FY",t.oFY,t.oFYtag,true],["pg","PG",t.oPG,t.oPGtag,true],["existing",ic("user"),t.tabOld,t.existingSub,false]];
    $("pcards").innerHTML = PC.map(c => `<button type="button" class="pc${c[4] ? "" : " ex"}" data-k="${c[0]}"><span class="lv">${c[1]}</span><span class="pt"><small>${c[4] ? esc(t.procNew) : "&nbsp;"}</small><b>${esc(c[2])}</b><em>${esc(c[3])}</em></span><span class="pv">${esc(t.procView)} →</span></button>`).join("");
    if (!$("pmodal").hidden) openProc(curProc);
    $("instr").innerHTML = t.instructions.map(x => `<li>${esc(x)}</li>`).join("");
    $("docs").innerHTML = t.docs.map(x => `<li>${esc(x)}</li>`).join("");
    $("faqList").innerHTML = t.faq.map(f => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("");

    // Popup content
    $("mTitle").textContent = t.popTitle + " " + C.year; $("mSub").textContent = t.popSub;
    $("mList").innerHTML = openList().map(e => `<tr><td><b style="color:var(--navy)">${esc(tx(e.text))}</b><br><small style="color:var(--muted)">${e.to ? esc(t.tillDate.replace("{d}", fmt(e.to))) : ""}</small></td><td class="n"><a class="btn btn-r" href="${esc(applyLink(e))}">${esc(t.apply)}</a></td></tr>`).join("");

    fees();
  }
  $("lang").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; lang = b.dataset.l; store.set("mdc_lang", lang); render(); });
  render();

  let seen = false; try{ seen = sessionStorage.getItem("mdc_pop") === "1"; }catch(e){}
  const maybePop = () => { if (anyOpen() && !seen && modal.hidden) setTimeout(openM, 900); };
  const api = C.events && C.events.apiUrl;
  if (api) {
    fetch(api, { credentials:"same-origin", headers:{ "Accept":"application/json" } })
      .then(r => r.ok ? r.json() : Promise.reject(r.status))
      .then(d => { EVS = Array.isArray(d) ? d : (d.items || []); render(); maybePop(); })
      .catch(() => maybePop());   // if the link fails, the list in CONFIG is used
  } else maybePop();
})();
