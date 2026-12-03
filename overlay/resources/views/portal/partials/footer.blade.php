{{--
| Partial: footer
| Contact details and credits come from config/portal.php.
--}}
<footer id="contact">
    <div class="w fc">
        <div>
            <h5 data-t="navContact"></h5>
            <p><b class="text-white">{{ config('portal.college.full_name') }}</b></p>
            <p>{{ config('portal.contact.address') }}</p>
            @if (!empty(config('portal.contact.phones')))
                <p>
                    @foreach (config('portal.contact.phones') as $phone)
                        <a href="tel:{{ preg_replace('/[^0-9+]/', '', $phone) }}">{{ $phone }}</a>@if (!$loop->last) / @endif
                    @endforeach
                </p>
            @endif
            <p><a href="{{ config('portal.links.college_site') }}" target="_blank" rel="noopener">{{ preg_replace('#^https?://#', '', config('portal.links.college_site')) }}</a></p>
        </div>

        <div>
            <h5 data-t="quick"></h5>
            <ul id="footerLinks"></ul>
        </div>

        <div>
            <h5 data-t="staffTitle"></h5>
            <p data-t="staffSub"></p>
            <p><a class="btn btn-o btn-outline-light" href="{{ config('portal.links.staff_login') }}" data-t="staffBtn"></a></p>
        </div>
    </div>

    <div class="bt">
        <div class="w">
            <span>{{ config('portal.footer.left') }}</span>
            <span>{{ config('portal.footer.right') }}</span>
        </div>
    </div>
</footer>
