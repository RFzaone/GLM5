document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const errorDiv = document.getElementById('error');
    
    // Disable button to prevent double submissions
    submitBtn.disabled = true;
    submitBtn.textContent = 'Logging in...';
    errorDiv.style.display = 'none';

    const formData = new FormData(form);

    fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        // Check if response is OK (status 200-299)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        // Success
        alert('Login Successful!');
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Login';
    })
    .catch(error => {
        // Handle errors
        console.error('Error:', error);
        errorDiv.style.display = 'block';
        errorDiv.textContent = 'Failed to login. Please try again.';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Login';
    });
});
