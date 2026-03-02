// ==========================================
// 📌 Registration Logic (Fixed Version)
// ==========================================

// Get The Registration Button
let regBtn = document.getElementById("reg-btn");

regBtn.addEventListener("click", function () {

    let emailInput = document.getElementById("email-1");
    let passwordInput = document.getElementById("pass-1");

    let userEmail = emailInput.value.trim();
    let userPassword = passwordInput.value.trim();

    if (!userEmail || !userPassword) {
        alert("Please Fill The Fields!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // 🔴 Prevent Duplicate Email
    let emailExists = users.some(function (user) {
        return user.regEmail === userEmail;
    });

    if (emailExists) {
        alert("This email is already registered. Please use a different email.");
        return;
    }

    // Create New User
    let newUser = {
        regEmail: userEmail,
        regPassword: userPassword,
        user_id: users.length + 1
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // ✅ VERY IMPORTANT FIX:
    // Clear any previous login session
    localStorage.removeItem("loggedInUser");

    // Clear Fields
    emailInput.value = "";
    passwordInput.value = "";

    // Move To Login Page
    window.location.href = "login.html";
});