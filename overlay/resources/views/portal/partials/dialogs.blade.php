{{--
| Partial: dialogs used by the home page
|   admissionDialog  – "Admissions open" popup (once per visit while live)
|   guideDialog      – step-by-step admission process
|   allNoticesDialog – every notice grouped by date
|   lightbox         – enlarged help-desk chart
--}}
<div class="modal" id="admissionDialog" hidden role="dialog" aria-modal="true" aria-labelledby="admissionDialogTitle">
    <div class="mb">
        <div class="bh">
            <span id="admissionDialogTitle"></span>
            <button type="button" class="x" id="admissionDialogClose" aria-label="Close">×</button>
        </div>
        <div class="bb">
            <p id="admissionDialogIntro" class="mb-10"></p>
            <table><tbody id="admissionDialogList"></tbody></table>
        </div>
    </div>
</div>

<div class="modal" id="guideDialog" hidden role="dialog" aria-modal="true" aria-labelledby="guideTitle">
    <div class="mb pmb">
        <div class="bh">
            <span id="guideTitle"></span>
            <button type="button" class="x" id="guideClose" aria-label="Close">×</button>
        </div>
        <div class="bb">
            <ol class="ptl" id="guideSteps"></ol>
            <div class="pact" id="guideActions"></div>
        </div>
    </div>
</div>

<div class="modal" id="allNoticesDialog" hidden role="dialog" aria-modal="true" aria-labelledby="allNoticesTitle">
    <div class="mb anmb">
        <div class="bh red">
            <span id="allNoticesTitle"></span>
            <button type="button" class="x" id="allNoticesClose" aria-label="Close">×</button>
        </div>
        <div class="anl" id="allNoticesList"></div>
    </div>
</div>

<div class="lb" id="lightbox"><img id="lightboxImage" alt="Help desk chart"></div>
