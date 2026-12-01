console.log("Login JS is working!");


const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let foundUser = null;
    let i = 0;

    while (i < users.length) {
        if (users[i].email === email && 
            users[i].password === password) {
            foundUser = users[i];
            break;
        }
        i++;
    }
    if (foundUser !== null) {
        //Save user infor without password
        let userData = {
            id: foundUser.id,
            name: foundUser.name,
            email: foundUser.email
        };
        localStorage.setItem("loggedInUser", JSON.stringify(userData));
        alert("Login successful! Welcome, " + foundUser.name);
        window.location.href = "account_management.html";
    }
    else {
        alert("Incorrect email or password. Please try again.");
    }
});