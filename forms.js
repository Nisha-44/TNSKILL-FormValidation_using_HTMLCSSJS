
const form = document.getElementById("registerForm");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const successMessage = document.getElementById("successMessage");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^[6-9]\d{9}$/;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

// Real-time validation
fullname.addEventListener("input", validateName);
email.addEventListener("input", validateEmail);
phone.addEventListener("input", validatePhone);
password.addEventListener("input", validatePassword);
confirmPassword.addEventListener("input", validateConfirmPassword);

form.addEventListener("submit", function(e){
    e.preventDefault();

    successMessage.innerText = "";

    const isValid =
        validateName() &&
        validateEmail() &&
        validatePhone() &&
        validatePassword() &&
        validateConfirmPassword();

    if(isValid){
        successMessage.innerText = "Registration Successful ✅";
        form.reset();
        clearBorders();
    }
});

function validateName(){
    if(fullname.value.trim().length < 3){
        setError(fullname, "Name must be at least 3 characters");
        return false;
    }
    setSuccess(fullname);
    return true;
}

function validateEmail(){
    if(!emailPattern.test(email.value)){
        setError(email, "Enter valid email address");
        return false;
    }
    setSuccess(email);
    return true;
}

function validatePhone(){
    if(!phonePattern.test(phone.value)){
        setError(phone, "Enter valid 10 digit phone number");
        return false;
    }
    setSuccess(phone);
    return true;
}

function validatePassword(){
    if(!passwordPattern.test(password.value)){
        setError(password, "Password must be 8+ chars, uppercase, lowercase, number & special char");
        return false;
    }
    setSuccess(password);
    return true;
}

function validateConfirmPassword(){
    if(password.value !== confirmPassword.value || confirmPassword.value === ""){
        setError(confirmPassword, "Passwords do not match");
        return false;
    }
    setSuccess(confirmPassword);
    return true;
}

function setError(input, message){
    const small = input.parentElement.querySelector("small");
    small.innerText = message;
    input.classList.add("error-border");
    input.classList.remove("success-border");
}

function setSuccess(input){
    const small = input.parentElement.querySelector("small");
    small.innerText = "";
    input.classList.remove("error-border");
    input.classList.add("success-border");
}

function clearBorders(){
    document.querySelectorAll("input").forEach(input=>{
        input.classList.remove("success-border");
    });
}