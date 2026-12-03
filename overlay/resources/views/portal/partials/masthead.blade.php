{{--
| Partial: masthead
| College crest, name and the "Online Admission Portal" label.
| Name / crest come from config/portal.php → college, images.
--}}
<div class="mast">
    <div class="w">
        <a href="{{ config('portal.links.home') }}">
            <img src="{{ config('portal.images.logo') }}" alt="{{ config('portal.college.name') }} crest">
        </a>
        <div>
            <div class="nm">{{ config('portal.college.name') }}</div>
            <div class="sb">
                {{ config('portal.college.subtitle') }}
                &nbsp;·&nbsp; <span id="mastAffiliation"></span>
                &nbsp;·&nbsp; <b id="mastAccreditation"></b>
            </div>
        </div>
        <div class="port">
            <b data-t="portal"></b>
            <span id="mastYear"></span>
        </div>
    </div>
</div>
