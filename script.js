document.addEventListener('DOMContentLoaded', () => {
    // --- Screen Elements ---
    const loginScreen = document.getElementById('login-screen');
    const homeScreen = document.getElementById('home-screen');
    const detailsScreen = document.getElementById('details-screen');

    // --- Control Elements ---
    const loginButton = loginScreen.querySelector('#login-form .btn.primary');    // Targeted Login button
    const registerToggle = document.getElementById('register-toggle');           // Toggle to Registration
    const loginToggle = document.getElementById('login-toggle');                 // Toggle back to Login
    const registerButton = loginScreen.querySelector('#register-form .btn.primary'); // Targeted Registration button
    const navItems = document.querySelectorAll('.bottom-nav .nav-item');
    const dashboardCards = homeScreen.querySelectorAll('.action-card');
    const backToHomeButton = document.getElementById('back-to-home');


    // --- Form Elements ---
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');


    /**
     * Function to switch the active screen
     * @param {HTMLElement} targetScreen - The screen element to display
     */
    function showScreen(targetScreen) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.add('hidden');
        });

        // Show the target screen
        targetScreen.classList.remove('hidden');

        // Toggle visibility of the bottom navigation based on the screen
        const nav = document.querySelector('.bottom-nav');
        if (targetScreen === loginScreen) {
            nav.style.display = 'none';
        } else {
            nav.style.display = 'flex';
        }
    }

    /**
     * Function to switch between Login and Register forms within the login-screen
     */
    function showLoginForm() {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
        loginScreen.querySelector('h2').textContent = "LOGIN";
    }

    function showRegisterForm() {
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
        loginScreen.querySelector('h2').textContent = "REGISTER";
    }


    // --- 1. Initial State ---
    showScreen(loginScreen);
    showLoginForm(); // Ensure login form is shown initially


    // --- 2. Login/Register Toggle Logic ---
    registerToggle.addEventListener('click', (e) => {
        e.preventDefault();
        console.log("Switching to Registration form...");
        showRegisterForm();
    });

    loginToggle.addEventListener('click', (e) => {
        e.preventDefault();
        console.log("Switching to Login form...");
        showLoginForm();
    });


    // --- 3. Login Logic ---
    loginButton.addEventListener('click', (e) => {
        e.preventDefault();
        console.log("Login successful. Navigating to Home...");
        showScreen(homeScreen);

        // Ensure Home nav item is active
        navItems.forEach(item => item.classList.remove('active'));
        document.querySelector('.bottom-nav a[href="#home"]').classList.add('active');
    });


    // --- 4. Register Logic (Simulated) ---
    registerButton.addEventListener('click', (e) => {
        e.preventDefault();
        // In a real app: validate input, send data to server
        console.log("Registration attempt successful. Returning to Login for sign-in.");
        
        // Simulate successful registration by redirecting back to the login form
        showLoginForm();
        alert("Registration Successful! Please log in with your new account."); 
    });


    // --- 5. Dashboard Card Actions (Simulate navigation) ---
    dashboardCards.forEach(card => {
        card.addEventListener('click', (e) => {
            const cardText = card.querySelector('p').textContent;

            if (cardText.includes('Saved Certificates')) {
                // Navigate to the Details screen
                showScreen(detailsScreen);
            } else {
                // Log other simulated actions
                console.log(`${cardText} clicked - performing action...`);
            }
        });
    });

    // --- 6. Back Button Logic ---
    backToHomeButton.addEventListener('click', () => {
        console.log("Back button clicked. Returning to Home.");
        showScreen(homeScreen);

        // Ensure Home nav item is active when returning
        navItems.forEach(item => item.classList.remove('active'));
        document.querySelector('.bottom-nav a[href="#home"]').classList.add('active');
    });

    // --- 7. Bottom Navigation Logic ---
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            // Update active state in the navigation bar
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Simulate screen change
            const target = item.getAttribute('href');
            if (target === '#home') {
                showScreen(homeScreen);
            } else {
                // Log non-implemented navigation clicks
                console.log(`Navigating to ${target} screen...`);
            }
        });
    });
});