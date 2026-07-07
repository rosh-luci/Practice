"use strict";
// LOGIN
const loginBtn = document.getElementById("loginBtn");
if (loginBtn) {
    loginBtn.addEventListener("click", () => {
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();
        if (username === "admin" && password === "12345") {
            window.location.href = "welcome.html";
        }
        else {
            alert("Login Failed! Invalid Username or Password.");
        }
    });
}
// FORGOT PASSWORD
function forgotPassword() {
    const username = document.getElementById("forgotUser").value.trim();
    const result = document.getElementById("result");
    // Hardcoded credentials
    const savedUser = "admin";
    const savedPass = "12345";
    if (username === "") {
        result.style.color = "red";
        result.innerHTML = "Please enter your username.";
        return;
    }
    if (username === savedUser) {
        result.style.color = "green";
        result.innerHTML = "Your Password is: <b>" + savedPass + "</b>";
    }
    else {
        result.style.color = "red";
        result.innerHTML = "Username not found.";
    }
}
// Make function accessible from HTML
window.forgotPassword = forgotPassword;
// Make functions available to HTML
window.register = register;
window.forgotPassword = forgotPassword;
//register page
function togglePassword() {
    const pass = document.getElementById("newPass");
    const confirm = document.getElementById("confirmPass");
    if (pass.type === "password") {
        pass.type = "text";
        confirm.type = "text";
    }
    else {
        pass.type = "password";
        confirm.type = "password";
    }
}
function register() {
    const fullname = document.getElementById("fullname").value;
    const username = document.getElementById("newUser").value;
    const email = document.getElementById("email").value;
    const mobile = document.getElementById("mobile").value;
    const role = document.getElementById("role").value;
    const gender = document.getElementById("gender").value;
    const password = document.getElementById("newPass").value;
    const confirm = document.getElementById("confirmPass").value;
    if (password !== confirm) {
        alert("Passwords do not match");
        return;
    }
    localStorage.setItem("fullname", fullname);
    localStorage.setItem("username", username);
    localStorage.setItem("email", email);
    localStorage.setItem("mobile", mobile);
    localStorage.setItem("role", role);
    localStorage.setItem("gender", gender);
    localStorage.setItem("password", password);
    alert("Registration Successful");
    window.location.href = "index.html";
}
const pass = document.getElementById("newPass");
if (pass) {
    pass.addEventListener("keyup", () => {
        const strength = document.getElementById("strength");
        if (pass.value.length < 6) {
            strength.innerHTML = "Weak Password";
            strength.style.color = "red";
        }
        else if (pass.value.length < 10) {
            strength.innerHTML = "Medium Password";
            strength.style.color = "orange";
        }
        else {
            strength.innerHTML = "Strong Password";
            strength.style.color = "lightgreen";
        }
        const showPassword = document.getElementById("showPassword");
        const password = document.getElementById("newPass");
        const confirmPassword = document.getElementById("confirmPass");
        if (showPassword && password && confirmPassword) {
            showPassword.addEventListener("change", () => {
                const type = showPassword.checked ? "text" : "password";
                password.type = type;
                confirmPassword.type = type;
            });
        }
    });
}
window.togglePassword = togglePassword;
window.register = register;
window.forgotPassword = forgotPassword;
