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


// This is the new and updated vresion of the above code///
let logBtn = document.getElementById("log-btn");

logBtn.addEventListener('click', function logInFun() {

    let logEmail = document.getElementById("log-email").value;
    let logPassword = document.getElementById("log-pass").value;

    // Safe retrieval (agar users na ho to empty array)
    let storedUser = JSON.parse(localStorage.getItem("users")) || [];

    let isFound = false; // match track karne ke liye

    for (let i = 0; i < storedUser.length; i++) {

        if (storedUser[i].regEmail === logEmail &&
            storedUser[i].regPassword === logPassword) {

            isFound = true;
            break; // sirf match milne par loop rokna hai
        }
    }

    // Loop ke baad decision lena hai
    if (isFound) {
        alert("Log In Successfully");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Credentials!");
        window.location.href = "index.html";
    }

});


