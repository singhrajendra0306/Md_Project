{{--
| Partial: Fee Structure
| Section tabs → course groups (collapsed, with fee range) → classes.
| Data: fee_structures table (see FeeStructureSeeder).
--}}
<div class="box sec" id="fees">
    <div class="bh">
        <span data-t="feesTitle"></span>
        <span class="ex" id="feeYear"></span>
    </div>
    <div class="ftools">
        <div class="ftabs" id="feeTabs"></div>
        <div class="fs">
            <span id="feeSearchIcon"></span>
            <input id="feeSearch" type="search" aria-label="Search fees">
        </div>
    </div>
    <div class="fhint" id="feeHint"></div>
    <div class="ftbl" id="feeTableWrap">
        <table>
            <thead>
                <tr>
                    <th data-t="colClass"></th>
                    <th class="n" data-t="colOpen"></th>
                    <th class="n" data-t="colRes"></th>
                    <th class="n" data-t="colFree"></th>
                </tr>
            </thead>
            <tbody id="feeBody"></tbody>
        </table>
    </div>
    <div class="fnote" id="feeNote"></div>
</div>
