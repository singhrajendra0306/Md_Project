<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow">
    <title>Admin Login – {{ config('portal.college.name') }}</title>
    <link rel="stylesheet" href="{{ asset('css/admin.css') }}?v={{ config('portal.asset_version') }}">
    <style>
        .login-box{max-width:380px;margin:80px auto;padding:28px;background:#fff;border:1px solid #ddd;border-radius:8px}
        .login-box h1{font-size:20px;margin:0 0 18px}
        .login-box label{display:block;margin:12px 0 4px;font-weight:600}
        .login-box input[type=text],.login-box input[type=password]{width:100%;padding:9px;box-sizing:border-box}
        .login-box button[type=submit]{margin-top:18px;width:100%;padding:10px;cursor:pointer}
        .pw-wrap{position:relative}
        .pw-wrap input{padding-right:64px !important}
        .pw-eye{position:absolute;right:6px;top:50%;transform:translateY(-50%);border:0;background:none;color:#0b2e59;font-weight:600;font-size:12px;cursor:pointer}
        .login-error{color:#b00020;margin-top:10px}
        .login-ok{color:#15803d;margin-top:10px}
        .login-note{color:#6b7280;font-size:12px;margin-top:14px}
    </style>
</head>
<body>
    <div class="login-box">
        <h1>{{ config('portal.college.name') }}<br><small>Admin Login</small></h1>
        <form method="POST" action="{{ route('login.attempt') }}">
            @csrf
            {{-- One box for e-mail OR mobile number – see AdminLoginController::login() --}}
            <label for="login">Email or mobile number</label>
            <input id="login" type="text" name="login" value="{{ old('login') }}" required autofocus autocomplete="username" maxlength="255">
            <label for="password">Password</label>
            <div class="pw-wrap">
                <input id="password" type="password" name="password" required>
                <button type="button" class="pw-eye" id="pwEye" aria-label="Show password">Show</button>
            </div>
            @error('login') <div class="login-error">{{ $message }}</div> @enderror
            @if (session('status')) <div class="login-ok">{{ session('status') }}</div> @endif
            <p class="login-note">For security you are logged out after 30 minutes without activity and when the browser is closed.</p>
            <button type="submit">Log in</button>
        </form>
    </div>
    <script>
        // Show / Hide password
        document.getElementById('pwEye').addEventListener('click', function () {
            var input = document.getElementById('password');
            var show = input.type === 'password';
            input.type = show ? 'text' : 'password';
            this.textContent = show ? 'Hide' : 'Show';
        });
    </script>
</body>
</html>
