{{--
| Partial: Student Login (top-right)
| For students whose admission is confirmed (User ID is issued after
| confirmation). The form posts to config('portal.login.action') with the
| field names set in config/portal.php → login.
--}}
<div class="box" id="login">
    <div class="bh"><span data-t="lTitle"></span></div>
    <div class="bb">
        <div class="note" data-t="lNote"></div>

        <form class="lf" id="studentLoginForm" method="POST" action="{{ config('portal.login.action') }}" novalidate>
            @csrf

            <label for="loginUser" data-t="lUser"></label>
            <div class="fld">
                <span id="loginUserIcon"></span>
                <input id="loginUser" name="{{ config('portal.login.username_field') }}" autocomplete="username">
            </div>

            <div class="lrow2">
                <label for="loginPassword" data-t="lPass"></label>
                <a href="{{ config('portal.login.forgot_url') }}" data-t="lForgot"></a>
            </div>
            <div class="fld">
                <span id="loginPasswordIcon"></span>
                <input id="loginPassword" name="{{ config('portal.login.password_field') }}" type="password" autocomplete="current-password">
                <button type="button" class="eye" id="togglePassword"></button>
            </div>

            <div class="lerr" id="loginError" hidden></div>
            <button class="btn btn-n full" type="submit" data-t="lBtn"></button>
        </form>

        <div class="secure">
            <span id="loginSecureIcon"></span>
            <span data-t="secure"></span>
        </div>
    </div>
</div>
