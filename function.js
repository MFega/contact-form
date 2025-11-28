

const first = document.getElementById("first");
const error1 = document.querySelector(".error1");

const last = document.getElementById("last");
const error2 = document.querySelector(".error2");

const email = document.getElementById("email");
const error3 = document.querySelector(".error3");

const message = document.getElementById("message");
const error5 = document.querySelector(".error5");

const success = document.querySelector(".message-success");

function validateEntry() {
    
  let isValid = true;

  // First name check
  if (first.value.trim() === "") {
    error1.style.display = "block";
    isValid = false;
  } else {
    error1.style.display = "none";
  }

  // Last name check
  if (last.value.trim() === "") {
    error2.style.display = "block";
    isValid = false;
  } else {
    error2.style.display = "none";
  }

  // Email check
  if (!email.value.match(/^[A-Za-z\._\-0-9]+@[A-Za-z]+\.[a-z]{2,4}$/)) {
    error3.style.display = "block";
    isValid = false;
  } else {
    error3.style.display = "none";
  }

  // Message check
  if (message.value.trim() === "") {
    error5.style.display = "block";
    isValid = false;
  } else {
    error5.style.display = "none";
  }

  return isValid;
}

document.querySelector("button").addEventListener("click", (e) => {
    e.preventDefault();
  
    const isFormValid = validateEntry();
   const isQueryValid = validateQuery()
   const isConsentValid = validateConsent()

    if (isFormValid && isQueryValid && isConsentValid) {
      success.style.display = "block"; // show success
      document.querySelector("form").reset(); // clear all inputs
    } else {
      success.style.display = "none"; // hide success if errors
    }
    
  });

const queryOptions = document.querySelectorAll('input[name="query"]');
const error4 = document.querySelector(".error4");

function validateQuery(){
    let isChecked = false
    queryOptions.forEach(option =>{
        if(option.checked){
            isChecked = true
        }
    })

    if(!isChecked){
        error4.style.display = "block"
        return false
    } else{
        error4.style.display = "none"
        
    }
    return true
}

const consentOptions = document.querySelector('input[name="consent"]');


function validateConsent(){
    let isChecked = false
    // consentOptions.forEach(option =>{
        if(consentOptions.checked){
            isChecked = true
        }
    // })

    if(!isChecked){
        return false
    } else{
        return true
    }
    
}
  