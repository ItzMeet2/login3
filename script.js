// In frontend/script.js

const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');
const signUpButton = document.getElementById('signup-button');
const signInButton = document.getElementById('signin-button'); // Make sure this is defined

// --- Toggle Animation ---
registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});

// --- Sign Up Logic ---
signUpButton.addEventListener('click', async () => {
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const messageElement = document.getElementById('signup-message');

    try {
        const response = await fetch('http://127.0.0.1:8000/api/register/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: name,
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            messageElement.style.color = '#16a34a'; // Green color for success
            messageElement.textContent = data.message;
            setTimeout(() => {
                container.classList.remove("active");
            }, 2000);
        } else {
            messageElement.style.color = '#ef4444'; // Red color for error
            messageElement.textContent = data.error || 'An unknown error occurred.';
        }

    } catch (error) {
        console.error('Error:', error);
        messageElement.style.color = '#ef4444';
        messageElement.textContent = 'Could not connect to the server.';
    }
});

// --- Sign In Logic ---
signInButton.addEventListener('click', async () => {
    const email = document.getElementById('signin-email').value;
    const password = document.getElementById('signin-password').value;
    const messageElement = document.getElementById('signin-message');

    try {
        const response = await fetch('http://127.0.0.1:8000/api/login/', { // Correct URL for login
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            messageElement.style.color = '#16a34a';
            messageElement.textContent = data.message;
            setTimeout(() => {
                // Correctly redirect to the dashboard served by Django
                window.location.href = '/static/Dashboard.html';
            }, 1000);
        } else {
            messageElement.style.color = '#ef4444';
            messageElement.textContent = data.error || 'An unknown error occurred.';
        }

    } catch (error) {
        console.error('Error:', error);
        messageElement.style.color = '#ef4444';
        messageElement.textContent = 'Could not connect to the server.';
    }
});
