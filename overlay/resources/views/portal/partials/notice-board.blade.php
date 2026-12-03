{{--
| Partial: Notice Board (top-centre)
| - Latest notices (from /admin/notices and admission announcements
|   ticked for "Notice Board"), scrolling when more than three.
| - "Archive" picker loads notices of any past date from the server.
| - Clicking the board opens the "All notices" dialog.
--}}
<div class="box" id="notices">
    <div class="bh red">
        <span data-t="board"></span>
        <label class="nbcal">
            <span id="noticeDateIcon"></span>
            <span data-t="nbPick"></span>
            <input type="date" id="noticeDate">
        </label>
    </div>
    <div class="nbs" id="noticeStatus"></div>
    <div class="nbv" id="noticeViewport">
        <ul class="nb" id="noticeList"></ul>
    </div>
    <div class="nbf">
        <button type="button" id="noticeViewAll"></button>
    </div>
</div>
