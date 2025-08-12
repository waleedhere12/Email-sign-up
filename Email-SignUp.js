let regex = /^[\w.-]+@[a-zA-Z\d-]+\.[a-zA-Z]{2,}$/;
let button = document.getElementById('SignUp-btn');
let emailInput = document.getElementById('email-input');
let error = document.getElementById('para');

button.addEventListener('click' , function(){
    let emailVaue = emailInput.value;

    if(regex.test(emailVaue)){
        error.textContent = `Valid email `
        error.style.color = "green"
    }else{
        error.textContent = `Please enter Valid email address`
        error.style.color = "red"
    }

    emailInput.value = ""
})