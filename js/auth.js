// ================= REGISTER =================

function registerUser(event){
event.preventDefault();

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let password = document.getElementById("password").value.trim();

if(!name || !email || !password){
alert("All fields are required");
return;
}

if(localStorage.getItem(email)){
alert("User already exists. Please login.");
return;
}

let user = { name, email, password };

localStorage.setItem(email, JSON.stringify(user));

let members = JSON.parse(localStorage.getItem("tys_members")) || [];

if(!members.includes(email)){
members.push(email);
localStorage.setItem("tys_members", JSON.stringify(members));
}

alert("Registration Successful");

window.location.href = "login.html";
}


// ================= LOGIN =================

function loginUser(event){
event.preventDefault();

let email = document.getElementById("email").value.trim();
let password = document.getElementById("password").value.trim();

let storedUser = localStorage.getItem(email);

if(storedUser){

let user = JSON.parse(storedUser);

if(user.password === password){

localStorage.setItem("tys_logged_user", user.name);

// 🔥 IMPORTANT (force reload with state)
window.location.href = "index.html";

}else{
alert("Wrong Password");
}

}else{
alert("User not found");
}

}


// ================= CHECK LOGIN =================

function checkLoginStatus(){

let user = localStorage.getItem("tys_logged_user");

let greeting = document.getElementById("user-greeting");
let logoutBtn = document.getElementById("logout-btn");
let loginLink = document.getElementById("login-link");
let registerLink = document.getElementById("register-link");

console.log("USER:", user); // 🔍 debug

if(user){

if(greeting) greeting.innerText = "Welcome " + user;

if(logoutBtn) logoutBtn.style.display = "block";

if(loginLink) loginLink.style.display = "none";

if(registerLink) registerLink.style.display = "none";

}

}


// ================= LOGOUT =================

function logoutUser(){
localStorage.removeItem("tys_logged_user");
location.reload();
}


// ================= FORCE RUN =================

// 🔥 THIS IS KEY FIX
window.addEventListener("load", function(){
checkLoginStatus();
});