// ------------------------------
// Spotify Login & Signup
// Frontend Validation
// ------------------------------

document.addEventListener("DOMContentLoaded", () => {

    // Login Form
    const loginForm = document.querySelector(".login-form");

    if (loginForm) {

        const loginButton = loginForm.querySelector("button");

        loginButton.addEventListener("click", function (e) {

            e.preventDefault();

            const email = loginForm.querySelector("input[type='email']").value.trim();
            const password = loginForm.querySelector("input[type='password']").value.trim();

            if (email === "" || password === "") {
                alert("Please enter your email and password.");
                return;
            }

            if (!validateEmail(email)) {
                alert("Please enter a valid email.");
                return;
            }

            alert("Login Successful! (Frontend Demo)");

            // Later replace with backend request
            // window.location.href = "index.html";

        });

    }

    // Signup Form
    const signupForm = document.querySelector(".signup-form");

    if (signupForm) {

        const signupButton = signupForm.querySelector("button");

        signupButton.addEventListener("click", function (e) {

            e.preventDefault();

            const inputs = signupForm.querySelectorAll("input");

            const fullName = inputs[0].value.trim();
            const email = inputs[1].value.trim();
            const password = inputs[2].value.trim();
            const confirmPassword = inputs[3].value.trim();

            if (
                fullName === "" ||
                email === "" ||
                password === "" ||
                confirmPassword === ""
            ) {
                alert("Please fill all fields.");
                return;
            }

            if (!validateEmail(email)) {
                alert("Invalid Email.");
                return;
            }

            if (password.length < 6) {
                alert("Password must be at least 6 characters.");
                return;
            }

            if (password !== confirmPassword) {
                alert("Passwords do not match.");
                return;
            }

            alert("Account Created Successfully! (Frontend Demo)");

            signupForm.reset();

        });

    }

});

// Email Validation

function validateEmail(email) {

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

}