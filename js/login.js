document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const loginMessage = document.getElementById('login-message');
    
    // Dummy credentials
    const validCredentials = {
        email: 'user@example.com',
        password: 'password123'
    };
    
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        if (email === validCredentials.email && password === validCredentials.password) {
            // Successful login
            loginMessage.textContent = 'Login successful! Redirecting...';
            loginMessage.style.color = 'green';
            
            // Store login status in localStorage
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
            
            // Redirect to home page after a short delay
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            // Failed login
            loginMessage.textContent = 'Invalid email or password. Try again.';
            loginMessage.style.color = 'red';
        }
    });
    
    // Check if user is already logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        const userEmail = localStorage.getItem('userEmail');
        loginMessage.textContent = `Already logged in as ${userEmail}. Redirecting...`;
        loginMessage.style.color = 'green';
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }
});