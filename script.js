// Deaclaration Section

var nameInput=document.getElementById("name")
var email=document.getElementById("email")
var password=document.getElementById("password")
var repassword=document.getElementById("repassword")
var form=document.getElementById("submit")
var wrong=document.querySelector(".err")
var success=document.querySelector(".success")

// API Declaration Section

const API="https://6889afa84c55d5c739531aef.mockapi.io/user_details"

// Button Click Section and all functions
form.addEventListener("submit", async(event)=>{
    event.preventDefault()
    if(password.value===repassword.value){
        wrong.innerHTML=''
        // alert("Password and Repassword is correct")
        
        const newdata={
            name:nameInput.value,
            email:email.value,
            password:password.value,
            repassword:repassword.value
        }

        await fetch(API, {
            method:'POST',
            headers:{'Content-Type' : 'Application/JSON'},
            body:JSON.stringify(newdata)
        })
        nameInput.value=''
        email.value=''
        password.value=''
        repassword.value=''

        var addsuccess=document.createElement("div")
        addsuccess.setAttribute("class","success d-flex justify-content-center align-items-center mt-2 p-1")
        addsuccess.innerHTML=`<p class=" mt-3 fs-5"><i class="bi bi-check-lg"></i> Your Details Successfully Added....</p>`
        success.append(addsuccess)

    }
    else{
        var passworderr=document.createElement("div")
        passworderr.setAttribute("class","err text-center")
        passworderr.innerHTML=`<p>Please Enter Correct Password</p>`
        wrong.append(passworderr)
    }
})



