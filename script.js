// delaration Section
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const checkbox=document.getElementById("checkbox")
const form=document.getElementById("signupForm")
const success=document.querySelector(".success")
// API  Call Section
const API="https://6889afa84c55d5c739531aef.mockapi.io/user_details"

// ADD Event Section
form.addEventListener("submit", async(event)=>{
    event.preventDefault()
    // Validation Section
    let isValid = true;

      // Username
      if(username.value.trim()===""){
        setError('usernameError','Please Enter User Name')
        isValid=false
      }
      else if (username.value.trim().length < 3) {
        setError('usernameError', 'Username must be at least 3 characters');
        isValid = false;
      } 
      else {
        setError('usernameError', '');
      }

      // Email
      if(email.value.trim()===""){
        setError('emailError','Please Enter Email ID')
        isValid=false
      }
      else if (!validateEmail(email.value.trim())) {
        setError('emailError', 'Please enter a valid email');
        isValid = false;
      } else {
        setError('emailError', '');
      }

      // Password
      if(password.value.trim()===""){
        setError('passwordError','Please Enter Password')
        isValid=false
      }
      else if (password.value.length < 6) {
        setError('passwordError', 'Password must be at least 6 characters');
        isValid = false;
      } else {
        setError('passwordError', '');
      }

      // Confirm Password
      if(confirmPassword.value.trim()===""){
        setError('confirmPasswordError','Please Enter ConfirmPassword')
        isValid=false
      }
      else if (confirmPassword.value !== password.value) {
        setError('confirmPasswordError', 'Passwords do not match');
        isValid = false;
      } else {
        setError('confirmPasswordError', '');
      }
    //   Checkbox
      if(!checkbox.checked){
        setError('checkboxError','Please Check the Box')
        isValid = false
      }
      else{
        setError('checkboxError', '')
      }

      if (isValid) {
        const newdata={
            name:username.value,
            email:email.value,
            password:password.value,
            repassword:confirmPassword.value
        }
        // Add to API Section
        await fetch(API, {
            method:'POST',
            headers:{'Content-Type' : 'Application/JSON'},
            body:JSON.stringify(newdata)
        })
        username.value=''
        email.value=''
        password.value=''
        confirmPassword.value=''

        var addsuccess=document.createElement("div")
        addsuccess.setAttribute("class","success d-flex justify-content-center align-items-center mt-2 p-1")
        addsuccess.innerHTML=`<p class=" mt-3 fs-5"><i class="bi bi-check-lg"></i> Your Details Successfully Added....</p>`
        success.append(addsuccess)

        
      }
    
})



// Error Section
    function setError(id, message) {
      document.getElementById(id).innerText = message;
    }
// Email Validation Section
    function validateEmail(email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(String(email).toLowerCase());
    }
