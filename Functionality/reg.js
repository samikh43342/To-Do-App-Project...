// Get The Registration Button
let regBtn = document.getElementById("reg-btn");

// Execute The Code By Pressing The Button and Move To Next Page//
regBtn.addEventListener("click", function clickingFunc(){
    // User Email//
let userEmail = document.getElementById("email-1").value;
// User Password//
let userPassword = document.getElementById("pass-1").value;
// One of Them should take place//
let users = JSON.parse(localStorage.getItem("users")) || [];
// Storing User Data In Obj//
let aUser = {
   regEmail: userEmail,
    regPassword: userPassword,
    user_id: users.length + 1,
}
// Pushing The Obj in Above Array//
users.push(aUser);
localStorage.setItem(("users"), JSON.stringify(users));
userEmail.value = "";
userPassword.value = "";

// Move To Login Page From Current Page//
window.location.href = "login.html";
// Making Fields Empty//

// 

});