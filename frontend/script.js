const pgOne = document.getElementById('pg_one');
const loginPg = document.getElementById('login_pg');
const signupPg = document.getElementById('signup_pg');
const changePg = document.getElementById('forgetpwd');
const changebutton = document.getElementById('forgotpassword');
const API_BASE_URL = 'http://127.0.0.1:8000';

document.getElementById('login').addEventListener("click", ()=>{pgOne.hidden=true; loginPg.hidden=false;})

document.getElementById('signup').addEventListener('click', ()=>{pgOne.hidden=true; signupPg.hidden=false;})

document.getElementById('signup_home').addEventListener("click", ()=>{pgOne.hidden=false; signupPg.hidden=true;})

document.getElementById('login_home').addEventListener("click", ()=>{pgOne.hidden=false; loginPg.hidden=true;})

document.getElementById('signupform').addEventListener('submit', async (e)=>{
    e.preventDefault();
    // signup form
    const firstname = document.getElementById('firstname').value.trim();
    const lastname = document.getElementById('lastname').value.trim();
    const email = document.getElementById('signupemail').value.trim();
    const password_signup = document.getElementById('signuppwd').value;
    const password_confirm = document.getElementById('pwdconfirm').value;

    const payload = {
        firstname, 
        lastname, 
        email,
        password_signup,
        password_confirm
    }

    document.getElementById('feedback_signup').textContent = "";
    document.getElementById('feedback_signup').className = "";

    if (!firstname || !lastname || !email || !password_signup || !password_confirm) {document.getElementById('feedback_signup').textContent = "Please fill in all fields"; return;}


    try {
        const response = await fetch('/register', {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
            });
        const data = await response.json()
        
        if (!response.ok) {
            throw new Error(data.detail || "Registration failed");
        }

        document.getElementById('feedback_signup').textContent = "Registration successful";
    } catch (error){
        document.getElementById('feedback_signup').textContent = "Registration failed";
    }
})

document.getElementById('loginform').addEventListener('submit', async (e)=>{
    e.preventDefault();
    // for login form
    const emaillogin = document.getElementById('loginemail').value.trim();
    const passwordlogin = document.getElementById('loginpwd').value;

    document.getElementById('feedback_login').textContent = "";
    document.getElementById('feedback_login').className = "";

    if (!emaillogin || !passwordlogin) {document.getElementById('feedback_login').textContent = "Please fill in all fields"; }

    const payload = {
        emaillogin, 
        passwordlogin
    }

    try {
        const response = await fetch('/login', {
            method: 'POST', 
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(payload)
        });
        const data = await response.json()

        if (!response.ok) {
            throw new Error(data.detail || "Registration failed");
        }
        document.getElementById('feedback_login').textContent = ("Login Succeessful");
    } catch (error){
        document.getElementById('feedback_login').textContent = ("Login Failed");
    }
})

changebutton.addEventListener("click", ()=>{
    document.getElementById('login_pg').hidden = true;
    changePg.hidden = false;
})

document.getElementById("pwdchange").addEventListener('submit', async (e)=>{
    e.preventDefault();

    const email = document.getElementById('emailchange').value.trim();
    const newpwd =  document.getElementById('newpwd').value;
    const newpwdconfirm = document.getElementById('newpwdcon').value;

    if (newpwd !== newpwdconfirm){
        document.getElementById('change_login').textContent = ("Password does not match");
        return;
    }

    const payload = {
        email, newpwd, newpwdconfirm
    }

    try {
        const response = await fetch(`/users/password`, {
            method: 'PUT', 
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(payload)
        })
        const data = await response.json()

        if (!response.ok) {
            throw new Error(data.detail || "Password change failed");
        }
        document.getElementById('change_login').textContent = ("Password change Successful");
    } catch (error){
        console.error("Password change error:", error);
        document.getElementById('change_login').textContent = error.message;
    }
})