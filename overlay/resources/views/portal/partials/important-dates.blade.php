{{--
| Partial: Important Dates (bottom, wide)
| Admission announcements ticked for "Important Dates" plus other academic
| events. Status (Upcoming / Ongoing / Completed) is calculated from dates.
| Admin screen: /admin/events
--}}
<div class="box" id="dates">
    <div class="bh">
        <span data-t="datesTitle"></span>
        <label class="nbcal">
            <span id="datesDateIcon"></span>
            <span data-t="dtPick"></span>
            <input type="date" id="datesDate">
        </label>
    </div>
    <div class="dtf" id="datesFilter"></div>
    <div class="nbs arch" id="datesStatus" hidden></div>
    <div class="dtw" id="datesTableWrap">
        <table>
            <thead>
                <tr>
                    <th data-t="cClass"></th>
                    <th data-t="cEvent"></th>
                    <th data-t="cDate"></th>
                    <th data-t="cStatus"></th>
                </tr>
            </thead>
            <tbody id="datesBody"></tbody>
        </table>
    </div>
    <div class="nbf" id="datesMoreWrap">
        <button type="button" id="datesMore"></button>
    </div>
</div>
