document.addEventListener('DOMContentLoaded', () => {
    // Password Toggle Logic
    const togglePass = document.getElementById('toggle-password');
    const adminPass = document.getElementById('admin-password');
    if (togglePass && adminPass) {
        togglePass.addEventListener('click', () => {
            const type = adminPass.getAttribute('type') === 'password' ? 'text' : 'password';
            adminPass.setAttribute('type', type);
            togglePass.classList.toggle('fa-eye');
            togglePass.classList.toggle('fa-eye-slash');
        });
    }

    // Hospital ID Generation Simulation (Sign Up)
    const registerForm = document.getElementById('hospital-register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const hospitalName = document.getElementById('hospital-name').value;
            const randomID = 'HOSP-' + Math.random().toString(36).substr(2, 4).toUpperCase() + '-' + Math.random().toString(36).substr(2, 4).toUpperCase();

            // Show the generated ID in a simulated success state
            const idPreview = document.getElementById('generated-id');
            idPreview.innerText = randomID;
            idPreview.style.background = '#dcfce7';

            alert(`Registration Successful!\nHospital Name: ${hospitalName}\nGenerated ID: ${randomID}\n\nPlease wait for admin verification.`);
        });
    }

    // Google Login Simulation
    const googleBtns = document.querySelectorAll('.btn-google');
    googleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
            btn.disabled = true;
            setTimeout(() => {
                alert('Google Authentication Successful!');
                btn.innerHTML = originalText;
                btn.disabled = false;
            }, 1200);
        });
    });

    // File Upload Simulation
    const uploadBoxes = document.querySelectorAll('.upload-box');
    uploadBoxes.forEach(box => {
        box.addEventListener('click', () => {
            const span = box.querySelector('span');
            const originalText = span.innerText;
            span.innerText = '📁 File Selected';
            box.style.borderColor = '#10b981';
            box.style.background = '#f0fdf4';
            setTimeout(() => {
                alert(`File Uploaded for: ${originalText}`);
            }, 500);
        });
    });
});

// Multi-step Navigation
function nextStep(stepNumber) {
    // Hide all panes
    const panes = document.querySelectorAll('.step-pane');
    panes.forEach(pane => pane.classList.remove('active'));

    // Show target pane
    const targetPane = document.getElementById(`step-${stepNumber}`);
    if (targetPane) targetPane.classList.add('active');

    // Update indicators
    const indicators = document.querySelectorAll('.step');
    indicators.forEach((indicator, index) => {
        if (index + 1 <= stepNumber) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });

    // Scroll to top of content
    document.querySelector('.register-content').scrollTop = 0;
}
