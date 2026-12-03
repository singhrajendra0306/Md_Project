{{--
| Partial: Online Admission box (top-left)
| Lists admission announcements that admin ticked for "Online Admission",
| only between their From and To dates. When none are live the box shows
| "Online admission is currently closed…".
| Admin screen: /admin/events
--}}
<div class="box" id="admission">
    <div class="bh">
        <span data-t="admPanel"></span>
        <span class="ex" id="admissionYear"></span>
    </div>
    <div class="adm" id="admissionList"></div>
</div>
