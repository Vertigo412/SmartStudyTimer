// ============================================================
// SMART STUDY TIMER
// loginAndRegister.js
// ============================================================


// ============================================================
// PAGE INITIALIZATION
// ============================================================

document.addEventListener("DOMContentLoaded", function () {
    initializeLoginForm();
    initializeRegisterForm();
});


// ============================================================
// LOGIN FORM HANDLER
// ============================================================

function initializeLoginForm() {
    const loginForm = document.querySelector("#login-form");

    if (!loginForm) {
        return;
    }

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

		if (!validateLoginFormOnSubmit(loginForm)) {
			return;
		}

        const formData = new FormData(e.target);
        const data = {};

        formData.forEach((value, key) => {
            data[key] = value;
        });

        fetch("http://localhost:8081/api/v1/user/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data),
            credentials: "include"
        })
        .then(function (response) {
            if (!response.ok) {
                return response.text().then(function (text) {
                    throw new Error(text);
                });
            }
            return response.json();
        })
        .then(function (data) {
            console.log("Login response:", data);

            if (data.status === true) {
                sessionStorage.setItem("username", data.username);
                localStorage.setItem("username", data.username);

                console.log("Stored username:", sessionStorage.getItem("username"));
                console.log("Stored username (localStorage):", localStorage.getItem("username"));

                window.location.assign("timer.html");
            } else {
                alert(data.message);
            }
        })
        .catch(function (error) {
            console.error("Error during login", error);
            alert(`There was an error during login: ${error.message}`);
        });
    });
}


// ============================================================
// REGISTER FORM HANDLER
// ============================================================

function initializeRegisterForm() {
    const registerForm = document.querySelector("#register-form");

    if (!registerForm) {
        return;
    }

    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();
		if (!validateRegisterFormOnSubmit(registerForm)) {
			return;
		}

        const formData = new FormData(e.target);
        const data = {};

        formData.forEach((value, key) => {
            data[key] = value;
        });

        fetch("http://localhost:8081/api/v1/user/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        .then(function (response) {
            if (!response.ok) {
                return response.text().then(function (text) {
                    throw new Error(text);
                });
            }
            return response.json();
        })
        .then(function (data) {
            console.log("Registration successful", data);
            window.location.assign("login.html");
        })
        .catch(function (error) {
            console.error("Error during registration", error);
            alert(`There was an error during registration: ${error.message}`);
        });
    });
}
