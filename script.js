// JavaScript code goes here
console.log('Page loaded successfully!');

// DOM Elements
const loginForm = document.getElementById('loginFormElement');
const signupForm = document.getElementById('signupFormElement');
const loginFormContainer = document.getElementById('loginForm');
const signupFormContainer = document.getElementById('signupForm');
const dashboard = document.getElementById('dashboard');

// Toggle between login and signup forms
function toggleForms() {
    if (loginFormContainer) {
        loginFormContainer.classList.toggle('hidden');
    }
    if (signupFormContainer) {
        signupFormContainer.classList.toggle('hidden');
    }
}

// Sign Up Function
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value.trim();
        
        // Validation
        if (!name) {
            alert('Please enter your name');
            return;
        }
        if (!email) {
            alert('Please enter your email');
            return;
        }
        if (password.length < 6) {
            alert('Password must be at least 6 characters long');
            return;
        }
        
        try {
            const userCredential = await auth.createUserWithEmailAndPassword(email, password);
            await userCredential.user.updateProfile({
                displayName: name
            });
            
            // Save additional user data to Firestore
            await db.collection('users').doc(userCredential.user.uid).set({
                name: name,
                email: email,
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            
            alert('Account created successfully!');
            signupForm.reset();
            // Redirect to main page after signup
            window.location.href = 'main.html';
        } catch (error) {
            console.error('Signup Error:', error);
            let errorMessage = error.message;
            let showLoginOption = false;
            
            // Handle specific Firebase errors
            if (error.code === 'auth/email-already-in-use') {
                errorMessage = 'This email is already registered.\n\nDo you want to login?';
                showLoginOption = true;
            } else if (error.code === 'auth/weak-password') {
                errorMessage = 'Password must be at least 6 characters long.';
            } else if (error.code === 'auth/invalid-email') {
                errorMessage = 'Please enter a valid email address.';
            } else if (error.code === 'auth/operation-not-allowed') {
                errorMessage = 'Email/Password signup is not enabled. Please try again later.';
            }
            
            if (showLoginOption) {
                const userChoice = confirm(errorMessage);
                if (userChoice) {
                    // Clear signup form
                    signupForm.reset();
                    // Switch to login form
                    toggleForms();
                    // Auto-fill email
                    document.getElementById('loginEmail').value = email;
                    document.getElementById('loginPassword').focus();
                }
            } else {
                alert('Error: ' + errorMessage);
            }
        }
    });
}

// Login Function
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value.trim();
        
        // Validation
        if (!email) {
            alert('Please enter your email');
            return;
        }
        if (!password) {
            alert('Please enter your password');
            return;
        }
        
        try {
            const userCredential = await auth.signInWithEmailAndPassword(email, password);
            alert('Login successful!');
            loginForm.reset();
            // Redirect to main page after login
            window.location.href = 'main.html';
        } catch (error) {
            console.error('Login Error:', error);
            let errorMessage = error.message;
            
            // Handle specific Firebase errors
            if (error.code === 'auth/invalid-login-credentials') {
                errorMessage = 'Email or password is incorrect. Please try again.';
            } else if (error.code === 'auth/user-not-found') {
                errorMessage = 'This email is not registered. Please sign up first.';
            } else if (error.code === 'auth/wrong-password') {
                errorMessage = 'Password is incorrect. Please try again.';
            } else if (error.code === 'auth/invalid-email') {
                errorMessage = 'Please enter a valid email address.';
            } else if (error.code === 'auth/too-many-requests') {
                errorMessage = 'Too many failed login attempts. Please try again later.';
            } else if (error.code === 'auth/operation-not-allowed') {
                errorMessage = 'Email/Password login is not enabled. Please try again later.';
            }
            
            alert('Error: ' + errorMessage);
        }
    });
}

// Logout Function
function logoutUser() {
    auth.signOut().then(() => {
        alert('Logged out successfully!');
        window.location.href = 'index.html';
    }).catch((error) => {
        alert('Error: ' + error.message);
    });
}

// Example: Add event listeners or functions below
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM fully loaded and parsed');
});

// AvikoGraphy Functions
// Toggle Sidebar (used in all pages with sidebar)
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.toggle('open');
    }
}

// Navigation helper
function navigateToAvikoGraphy() {
    window.location.href = 'avikography.html';
}
