// Taking LogIn Button //
// let logBtn = document.getElementById("log-btn");

// // Performing The Function Through Button//
// logBtn.addEventListener('click', function logInFun(){
//     //Log in Email 
// let logEmail = document.getElementById("log-email").value;
// // Log in Password 
// let logPassword = document.getElementById("log-pass").value;
// // Taking Data From Local Storage and Comparing that with user present data//
// let storedUser = JSON.parse(localStorage.getItem(("users")));
// // Comparing It With The Present Data 
// for(let i=0; i<storedUser.length; i++){
//     if(storedUser[i].regEmail === logEmail && storedUser[i].regPassword=== logPassword){
//         alert("Log In Successfully")
//         window.location.href = "dashboard.html";
//     }else{alert("Invalid Credentials!")
//         window.location.href = "index.html";
//     }
//      break;
// }

// })

// Above is the old code//


// // This is the new and updated vresion of the above code///
// let logBtn = document.getElementById("log-btn");

// logBtn.addEventListener('click', function logInFun() {

//     let logEmail = document.getElementById("log-email").value;
//     let logPassword = document.getElementById("log-pass").value;
//     // 
//     if(!logEmail || !logPassword){
//         alert("Please Fill The Fields!");
//         return;
//     }

//     // Safe retrieval (agar users na ho to empty array)
//     let storedUser = JSON.parse(localStorage.getItem("users")) || [];

//     let isFound = false; // match track karne ke liye

//     for (let i = 0; i < storedUser.length; i++) {

//         if (storedUser[i].regEmail === logEmail &&
//             storedUser[i].regPassword === logPassword) {

//             isFound = true;
//             break; // sirf match milne par loop rokna hai
//         }
//     }

//     // Loop ke baad decision lena hai
//     if (isFound) {
//         alert("Log In Successfully");
//         window.location.href = "dashboard.html";
//     } else {
//         alert("Invalid Credentials!");
//         window.location.href = "index.html";
//     }

// });


// Updadted Version

// ==========================================
// 🚫 Prevent Logged-In User From Login Page
// ==========================================

let alreadyLoggedIn = localStorage.getItem("loggedInUser");

if (alreadyLoggedIn) {
    // If user already logged in, send to dashboard
    window.location.href = "dashboard.html";
}



// ==========================================
// 📌 Login Logic
// ==========================================

let logBtn = document.getElementById("log-btn");

logBtn.addEventListener("click", function () {

    let emailInput = document.getElementById("log-email");
    let passwordInput = document.getElementById("log-pass");

    let logEmail = emailInput.value.trim();
    let logPassword = passwordInput.value.trim();

    // Empty field check
    if (!logEmail || !logPassword) {
        alert("Please Fill The Fields!");
        return;
    }

    // Safe retrieval
    let storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Find matching user
    let foundUser = storedUsers.find(function (user) {
        return user.regEmail === logEmail &&
               user.regPassword === logPassword;
    });

    if (foundUser) {

        // ✅ Save session
        localStorage.setItem("loggedInUser", JSON.stringify(foundUser));

        alert("Log In Successfully!");

        // Clear fields
        emailInput.value = "";
        passwordInput.value = "";

        // Redirect to dashboard
        window.location.href = "dashboard.html";

    } else {

        alert("Invalid Credentials!");
    }

});



// ==========================================
// 🔁 Register Link Redirection
// ==========================================

let registerLink = document.querySelector(".register-link a");

if (registerLink) {
    registerLink.addEventListener("click", function () {
        window.location.href = "index.html"; // your registration page
    });
}

