function validateForm() {
    var isValid = true;


    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;


    const usernameError = document.getElementById("usernameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");


    usernameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";


    if (username.length < 3) {
        usernameError.textContent = "Username must be at least 3 characters long.";
        return false;
    }


    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        return false;
    }

 if (password.length < 4) {
    passwordError.textContent = "Password must be at least 4 characters long.";
    return false;
}
}
