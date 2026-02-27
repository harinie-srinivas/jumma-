document.addEventListener('DOMContentLoaded', () => {
    const signinPage = document.getElementById('signin-page');
    const signupPage = document.getElementById('signup-page');
    const goToSignup = document.getElementById('go-to-signup');
    const goToSignin = document.getElementById('go-to-signin');

    const toggleSigninPassword = document.getElementById('toggle-signin-password');
    const signinPasswordInput = document.getElementById('signin-password');

    // Page Switching
    goToSignup.addEventListener('click', (e) => {
        e.preventDefault();
        signinPage.classList.add('hidden');
        signupPage.classList.remove('hidden');
    });

    goToSignin.addEventListener('click', (e) => {
        e.preventDefault();
        signupPage.classList.add('hidden');
        signinPage.classList.remove('hidden');
    });

    // Password Toggle
    toggleSigninPassword.addEventListener('click', () => {
        const type = signinPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        signinPasswordInput.setAttribute('type', type);
        toggleSigninPassword.classList.toggle('fa-eye');
        toggleSigninPassword.classList.toggle('fa-eye-slash');
    });

    // Form Submissions (Simulated)
    document.getElementById('signin-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Sign In successful! (Simulated)');
    });

    document.getElementById('signup-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Account created successfully! (Simulated)');
    });

    // Google Sign-In/Up (Simulated)
    const handleGoogleClick = (e) => {
        e.preventDefault();
        const btn = e.currentTarget;
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connecting to Google...';
        btn.disabled = true;

        setTimeout(() => {
            alert('Connected to Google! (Simulated)');
            btn.innerHTML = originalText;
            btn.disabled = false;
        }, 1500);
    };

    const googleSigninBtn = document.getElementById('google-signin');
    const googleSignupBtn = document.getElementById('google-signup');

    if (googleSigninBtn) googleSigninBtn.addEventListener('click', handleGoogleClick);
    if (googleSignupBtn) googleSignupBtn.addEventListener('click', handleGoogleClick);
});
