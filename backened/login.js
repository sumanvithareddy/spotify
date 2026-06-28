// =============================
// Spotify Login & Signup
// Connects to Node.js Backend
// =============================

const API_URL = "http://localhost:5000/api/auth";

// -----------------------------
// LOGIN
// -----------------------------
const loginForm = document.querySelector(".login-form");

if (loginForm) {

    const loginButton = loginForm.querySelector("button");

    loginButton.addEventListener("click", async (e) => {

        e.preventDefault();

        const email = loginForm.querySelector("input[type='email']").value.trim();
        const password = loginForm.querySelector("input[type='password']").value.trim();

        if (!email || !password) {
            alert("Please fill all fields.");
            return;
        }

        try {

            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });

            const data = await response.json();

            if (data.success) {

                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));

                alert("Login Successful!");

                window.location.href = "index.html";

            } else {

                alert(data.message);

            }

        } catch (err) {

            alert("Server not running!");

        }

    });

}


// -----------------------------
// SIGNUP
// -----------------------------
const signupForm = document.querySelector(".signup-form");

if (signupForm) {

    const signupButton = signupForm.querySelector("button");

    signupButton.addEventListener("click", async (e) => {

        e.preventDefault();

        const inputs = signupForm.querySelectorAll("input");

        const fullName = inputs[0].value.trim();
        const email = inputs[1].value.trim();
        const password = inputs[2].value.trim();
        const confirmPassword = inputs[3].value.trim();

        if (!fullName || !email || !password || !confirmPassword) {
            alert("Please fill all fields.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        try {

            const response = await fetch(`${API_URL}/signup`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    fullName,
                    email,
                    password

                })

            });

            const data = await response.json();

            if (data.success) {

                alert("Account Created Successfully!");

                document.getElementById("login").checked = true;

                signupForm.reset();

            } else {

                alert(data.message);

            }

        } catch (err) {

            alert("Server not running!");

        }

    });

}