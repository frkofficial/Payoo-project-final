// login button functionality
document.getElementById('loginButton')
.addEventListener("click", function(e) {
    // prevent form reload
    e.preventDefault();

    const mobileNumber = 1843433230;
    const pinNumber = 3230;

    

    //    for mobile number match
   const mobileNumberValue = parseInt(document.getElementById("mobile-number").value //value ta ber kore oita ke integer ae convert korlam just
)
    
    // for pin number match
    const pinNumberValue = parseInt(document.getElementById("pin-number").value)

     

    // check match
    if(mobileNumberValue === mobileNumber && pinNumberValue === pinNumber) {
        window.location.href = "./home.html";
    } else {
        alert("Invalid credentials") // ashtece na
    }
});
