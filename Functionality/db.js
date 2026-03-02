// Task Adding Button//
let addingBtn = document.getElementById("adding-btn");

// Task Removing Button//
let removingBtn = document.getElementById("removing-btn");

// Performing Function On Add Button//
addingBtn.addEventListener("click", function addition(){
// Taking and Reading The Task Title//
let taskTitle = document.getElementById("task-title").value;
// Taking and Reading The Task Description//
let taskDescription = document.getElementById("task-des").value;
// Making an array for saving todos tasks//
let todosArray = JSON.parse(localStorage.getItem("allToDos")) || [];



// Taking The Users Array and Extracting The User Id From It//
let currentUser = JSON.parse(localStorage.getItem("users"));
let theNewUser = currentUser[currentUser.length-1];
let lastUserId = theNewUser.user_id;



// Creating an object of the todos tasks//
let aToDo = {
    task_Title: taskTitle,
    task_Desc: taskDescription,
    task_ID: todosArray.length + 1,
    status: "Not Completed",
    userId: lastUserId
};


// Pushing The Task In The Above Array
todosArray.push(aToDo);
// Converting The Array to string and saving in local storage
localStorage.setItem(("allToDos"), JSON.stringify(todosArray));


// Filtering Every Task for a Specific User// Problem Problem Problem
// let filteringToDo = todosArray.filter(function comparingFun(aTask) {
//    let onlySpecificToDo = aTask.userId === lastUserId;
//    return onlySpecificToDo;

// })
// Problem Problem Problem


// Creating A New Element and Showing The Todos on UI//
let parentElement = document.getElementById("result-area");
// New Element//
let newChildElement = document.createElement('li');
// 
newChildElement.innerText= `Title: ${aToDo.task_Title} - Task-Desription: ${aToDo.task_Desc} - Task-ID: ${aToDo.task_ID} - Status:${aToDo.status}`;
parentElement.appendChild(newChildElement);

})

// Removing a Task//
removingBtn.addEventListener("click", function (){
let parentEle = document.getElementById("result-area");
parentEle.lastElementChild.remove();
let todosArray = JSON.parse(localStorage.getItem("allToDos")) || [];                                 //document.getElementById("allToDos") || []; 
todosArray.pop();
localStorage.setItem("allToDos", JSON.stringify(todosArray));

});

// Login Out The User//
let logOutBtn = document.getElementById("logout-btn");
// 
logOutBtn.addEventListener("click", function(){
let userArray = JSON.parse(localStorage.getItem("users")) || [];
// 
userArray.pop();
// 
localStorage.setItem("users",JSON.stringify(userArray));
// let latestUser = userArray.length-1;
// 
window.location.href = "index.html";

});


// This Area is for showing the Email in Dashboard from the beginning//
let userArray = JSON.parse(localStorage.getItem("users"));
// Extracting The User Email and Showing it in Email Field
let theLastUser = userArray[userArray.length-1];
//Taking Out The User Email
let theEmail = theLastUser.regEmail;
// Taking The Email Field//
 document.getElementById("e-mail-show").value =theEmail ;






