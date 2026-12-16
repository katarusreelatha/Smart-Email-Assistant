
const API_URL = "http://127.0.0.1:5000";

// SIGNUP
async function signupUser() {
    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    const message = document.getElementById("signupMessage");

    try {
        const response = await fetch(`${API_URL}/signup`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({name, email, password})
        });

        const result = await response.json();

        message.textContent = result.message || result.error;

        if (response.ok) {
            message.style.color = "green";

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1000);
        } else {
            message.style.color = "red";
        }

    } catch (error) {
        message.textContent = "Backend connection failed!";
        message.style.color = "red";
    }
}


// LOGIN
async function loginUser() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const message = document.getElementById("loginMessage");

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({email, password})
        });

        const result = await response.json();

        if (response.ok) {
            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(result.user)
            );

            message.textContent = "Login successful!";
            message.style.color = "green";

            window.location.href = "index.html";

        } else {
            message.textContent = result.error;
            message.style.color = "red";
        }

    } catch (error) {
        message.textContent = "Backend connection failed!";
        message.style.color = "red";
    }
}


// LOGOUT
function logoutUser() {
    localStorage.removeItem("loggedInUser");
    alert("Logged out successfully!");
    window.location.href = "login.html";
}


// DISPLAY USER NAME
function displayUser() {
    const user = JSON.parse(
        localStorage.getItem("loggedInUser")
    );

    const welcome = document.getElementById("welcomeUser");

    if (welcome && user) {
        welcome.textContent = "Welcome, " + user.name + "!";
    }
}

document.addEventListener("DOMContentLoaded", displayUser);
