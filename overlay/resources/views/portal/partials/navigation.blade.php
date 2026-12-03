{{--
| Partial: main navigation bar
| - "Admission" shows an OPEN / CLOSED badge (set by portal.js from the
|   admission announcements switched on by admin).
| - "Faculty & Staff" dropdown links come from config/portal.php → links.
--}}
<nav class="main">
    <div class="w">
        <button type="button" class="burger" id="menuToggle" aria-label="Menu">☰</button>

        <ul id="mainMenu">
            <li><a href="#top" data-t="navHome"></a></li>
            <li><a href="#admission" class="admnav"><span data-t="navAdm"></span><sup id="admissionBadge"></sup></a></li>
            <li><a href="#process" data-t="procTitle"></a></li>
            <li><a href="#fees" data-t="navFees"></a></li>
            <li><a href="#notices" data-t="navNotices"></a></li>
            <li class="has-dropdown">
                <a href="#" class="ddt"><span data-t="navFac"></span> ▾</a>
                <div class="dd" id="facultyMenu"></div>
            </li>
            <li><a href="{{ config('portal.links.alumni') }}" target="_blank" rel="noopener" data-t="navAlumni"></a></li>
            <li><a href="#faq" data-t="navFaq"></a></li>
            <li><a href="#contact" data-t="navContact"></a></li>
        </ul>

        <div class="nlog">
            <a href="{{ config('portal.links.staff_login') }}"><span id="navStaffIcon"></span><span data-t="mStaff"></span></a>
        </div>
    </div>
</nav>
