"use strict";
const username = document.getElementById("username");
const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
loginBtn.addEventListener("click", () => {
    const user = username.value.trim();
    const pass = password.value.trim();
    // Sample Login
    if (user === "admin" && pass === "123") {
        console.log("Redirecting...");
        window.location.href = "./welcome.html";
    }
    else {
        alert("Login Failed!\nTry Again.");
    }
});
