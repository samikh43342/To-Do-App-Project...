// // Task Adding Button//
// let addingBtn = document.getElementById("adding-btn");

// // Task Removing Button//
// let removingBtn = document.getElementById("removing-btn");

// // Performing Function On Add Button//
// addingBtn.addEventListener("click", function addition(){
// // Taking and Reading The Task Title//
// let taskTitle = document.getElementById("task-title").value;
// // Taking and Reading The Task Description//
// let taskDescription = document.getElementById("task-des").value;
// if(!taskTitle || !taskDescription){
//     alert("Pleas Fill The Fields!");
//     return;
// }
// // Making an array for saving todos tasks//
// let todosArray = JSON.parse(localStorage.getItem("allToDos")) || [];



// // Taking The Users Array and Extracting The User Id From It//
// let currentUser = JSON.parse(localStorage.getItem("users"));
// let theNewUser = currentUser[currentUser.length-1];
// let lastUserId = theNewUser.user_id;



// // Creating an object of the todos tasks//
// let aToDo = {
//     task_Title: taskTitle,
//     task_Desc: taskDescription,
//     task_ID: todosArray.length + 1,
//     status: "Not Completed",
//     userId: lastUserId
// };


// // Pushing The Task In The Above Array
// todosArray.push(aToDo);
// // Converting The Array to string and saving in local storage
// localStorage.setItem(("allToDos"), JSON.stringify(todosArray));


// // Creating A New Element and Showing The Todos on UI//
// let parentElement = document.getElementById("result-area");
// // New Element//
// let newChildElement = document.createElement('li');
// // 
// newChildElement.innerText= `Title: ${aToDo.task_Title} - Task-Desription: ${aToDo.task_Desc} - Task-ID: ${aToDo.task_ID} - Status:${aToDo.status}`;
// parentElement.appendChild(newChildElement);

// })

// // Removing a Task//
// removingBtn.addEventListener("click", function (){
// let parentEle = document.getElementById("result-area");
// parentEle.lastElementChild.remove();
// let todosArray = JSON.parse(localStorage.getItem("allToDos")) || [];               //document.getElementById("allToDos") || []; 
// todosArray.pop();
// localStorage.setItem("allToDos", JSON.stringify(todosArray));

// });

// // Login Out The User//
// let logOutBtn = document.getElementById("logout-btn");
// // 
// logOutBtn.addEventListener("click", function(){
// let userArray = JSON.parse(localStorage.getItem("users")) || [];
// // 
// userArray.pop();
// // 
// localStorage.setItem("users",JSON.stringify(userArray));
// // let latestUser = userArray.length-1;
// // 
// window.location.href = "index.html";

// });


// // This Area is for showing the Email in Dashboard from the beginning//
// let userArray = JSON.parse(localStorage.getItem("users"));
// // Extracting The User Email and Showing it in Email Field
// let theLastUser = userArray[userArray.length-1];
// //Taking Out The User Email
// let theEmail = theLastUser.regEmail;
// // Taking The Email Field//
//  document.getElementById("e-mail-show").value = theEmail ;




// // Authentication is necessary so that the user cannot move to 


// Updated Code//
// ===========================================
// 🚫 PROTECT DASHBOARD (No Direct URL Access)
// ===========================================

let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (!loggedInUser) {
    // If no logged-in user → go to login
    window.location.href = "login.html";
}



// ===========================================
// 📧 SHOW LOGGED-IN USER EMAIL
// ===========================================

let emailField = document.getElementById("e-mail-show");
emailField.value = loggedInUser.regEmail;



// ===========================================
// 📦 LOAD TASKS ON PAGE LOAD (Persist After Refresh)
// ===========================================

let resultArea = document.getElementById("result-area");
let allTodos = JSON.parse(localStorage.getItem("allToDos")) || [];

// Filter tasks only for logged-in user
let userTasks = allTodos.filter(function (task) {
    return task.userId === loggedInUser.user_id;
});

// Show tasks on UI
userTasks.forEach(function (task) {
    createTaskElement(task);
});



// ===========================================
// ➕ ADD TASK
// ===========================================

let addingBtn = document.getElementById("adding-btn");

addingBtn.addEventListener("click", function () {

    let titleInput = document.getElementById("task-title");
    let descInput = document.getElementById("task-des");

    let taskTitle = titleInput.value.trim();
    let taskDescription = descInput.value.trim();

    if (!taskTitle || !taskDescription) {
        alert("Please Fill The Fields!");
        return;
    }

    let todosArray = JSON.parse(localStorage.getItem("allToDos")) || [];

    let newTask = {
        task_Title: taskTitle,
        task_Desc: taskDescription,
        task_ID: Date.now(), // unique id
        status: "Not Completed",
        userId: loggedInUser.user_id
    };

    todosArray.push(newTask);
    localStorage.setItem("allToDos", JSON.stringify(todosArray));

    createTaskElement(newTask);

    // Clear only task fields
    titleInput.value = "";
    descInput.value = "";
});



// ===========================================
// ❌ REMOVE LAST TASK (Only Current User)
// ===========================================

let removingBtn = document.getElementById("removing-btn");

removingBtn.addEventListener("click", function () {

    let todosArray = JSON.parse(localStorage.getItem("allToDos")) || [];

    // Find last task of current user
    for (let i = todosArray.length - 1; i >= 0; i--) {
        if (todosArray[i].userId === loggedInUser.user_id) {
            todosArray.splice(i, 1);
            break;
        }
    }

    localStorage.setItem("allToDos", JSON.stringify(todosArray));

    // Reload UI safely
    location.reload();
});



// ===========================================
// 🚪 LOGOUT (Proper Way)
// ===========================================

let logOutBtn = document.getElementById("logout-btn");

logOutBtn.addEventListener("click", function () {

    // Only remove session
    localStorage.removeItem("loggedInUser");

    window.location.href = "login.html";
});



// ===========================================
// 🛠 FUNCTION TO CREATE TASK ELEMENT
// ===========================================

function createTaskElement(task) {

    let newLi = document.createElement("li");

    newLi.innerText =
        `Title: ${task.task_Title} | Description: ${task.task_Desc} | Status: ${task.status}`;

    resultArea.appendChild(newLi);
}





