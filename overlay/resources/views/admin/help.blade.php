{{--
| Admin: How it works (/admin/help) – open to every logged-in user.
| Explains roles and where every entry appears on the home page.
| Keep in step with docs/ADMIN-GUIDE.md.
--}}
@extends('layouts.admin')

@section('title', 'How it works')

@section('content')
    <section class="card">
        <h1 class="card-title">How it works</h1>

        <h3 class="sub-title">1. Who can do what</h3>
        <table class="table">
            <thead><tr><th>Role</th><th>Can change</th><th>Can add users</th></tr></thead>
            <tbody>
                <tr><td><span class="badge badge-red">Super Admin</span> <span class="badge badge-red">Owner</span></td><td>Everything</td><td>Yes – Super Admins, Admins and Users. Nobody can edit or disable the owner.</td></tr>
                <tr><td><span class="badge badge-red">Super Admin</span></td><td>Everything (developers working under the owner)</td><td>Yes – Super Admins, Admins and Users. Cannot touch the owner.</td></tr>
                <tr><td><span class="badge">Admin</span></td><td>Every section</td><td>Yes – Users only, and chooses which sections each User may change. Never sees the Super Admin option.</td></tr>
                <tr><td><span class="badge">User</span></td><td>Only the sections ticked for him / her</td><td>No</td></tr>
            </tbody>
        </table>
        <p class="hint">Example: a clerk who only updates exam-form dates gets just <b>Important Dates</b>. A disabled user cannot log in; nothing he added is lost.</p>

        <h3 class="sub-title">2. Where each entry appears on the website</h3>
        <table class="table">
            <thead><tr><th>Screen (permission)</th><th>What you add</th><th>Where it appears</th></tr></thead>
            <tbody>
                <tr>
                    <td><b>Online Admission</b></td>
                    <td>Admission announcement (e.g. "Admission for 12th started")</td>
                    <td>
                        Only where you tick – any combination:<br>
                        ☑ <b>Online Admission box</b> (only between From and To dates, also the "Admissions open" popup and the OPEN badge in the menu)<br>
                        ☑ <b>Notice Board</b> (on the Notice date, or From date)<br>
                        ☑ <b>Important Dates</b> (status worked out from the dates)<br>
                        When ticked for Notice Board it is also part of the <b>Latest</b> ticker (the 6 newest notices). If you choose a "Process-guide Apply button", the Apply button in that Admission Process guide links to it while it is open.
                    </td>
                </tr>
                <tr><td><b>Important Dates</b></td><td>Other event: scholarship, scrutiny, exam form …</td><td><b>Important Dates</b> only. Upcoming / Ongoing / Completed from the dates.</td></tr>
                <tr><td><b>Notice Board</b></td><td>General notice, optional PDF</td><td><b>Notice Board</b> and the <b>Latest</b> ticker (6 newest notices). "NEW" badge for recent ones; "Pin" keeps it at the top. Older notices via the Archive date picker.</td></tr>
                <tr><td><b>Help Desk</b></td><td>Course / service + contact person, office timing</td><td><b>Help Desk</b> box: visitor picks Aided / Unaided / Other, then the course, and sees the contact.</td></tr>
                <tr><td><b>Admission Process</b></td><td>Steps of the 4 guides (11th, First Year, PG, Existing)</td><td>The step list that opens when a visitor clicks a card in <b>Admission Process</b>.</td></tr>
                <tr><td><b>Fee Structure</b></td><td>Tab → Course group → Class with 3 amounts</td><td><b>Fee Structure</b> table (only the current academic year).</td></tr>
                <tr><td><b>Important Instructions</b></td><td>One instruction per entry</td><td>Numbered list in <b>Important Instructions</b>.</td></tr>
                <tr><td><b>Documents Required</b></td><td>One document per entry</td><td>List in <b>Documents Required</b>.</td></tr>
                <tr><td><b>FAQ</b></td><td>Question + answer</td><td><b>Frequently Asked Questions</b> (click a question to open the answer).</td></tr>
            </tbody>
        </table>

        <h3 class="sub-title">3. Good to know</h3>
        <ul class="plain">
            <li>Text is in English, मराठी and हिंदी. If Marathi or Hindi is left empty, the website shows the English text.</li>
            <li><b>Hide</b> removes an entry from the website without deleting it; <b>Show</b> brings it back.</li>
            <li>An admission entry ticked for Notice Board or Important Dates is still edited under <b>Online Admission</b> – the Notice Board and Important Dates screens list only their own entries.</li>
            <li>Changes appear on the website immediately. Press Ctrl+F5 on the website if you still see the old version.</li>
        </ul>

        <h3 class="sub-title">4. Security</h3>
        <ul class="plain">
            <li>You are logged out after <b>30 minutes without activity</b> and when the browser is closed. On a shared PC always click <b>Log out</b>.</li>
            <li>Log in with your <b>e-mail or your 10-digit mobile number</b> (set it yourself under <b>My account</b>, or an Admin sets it on the Users screen).</li>
            <li><b>5 wrong passwords</b> lock the login for <b>15 minutes</b>.</li>
            <li>Passwords: 8–20 characters with a capital letter, a small letter, a number and a special character (e.g. @ # $ %). No spaces. Use <b>Suggest a strong password</b> if you like.</li>
            <li>A password given by an Admin is temporary: the user must set his own at the first login. After that it can be changed any time under <b>My account</b>.</li>
            <li>Every add / change / delete and every login is recorded in the <b>Activity log</b> (visible to Admin and Super Admin).</li>
        </ul>
    </section>
@endsection
