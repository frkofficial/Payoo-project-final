

// function to get values to reUse
function getInputNumber(id){
   const inputValue =  parseInt(document.getElementById(id).value
)
return inputValue
}

// function to get innertext

function getInnerText(id){
   const element = parseInt(document.getElementById(id).innerText)

   return element
}

// to set innerText
function setInnerText(value){
   const availableBalanceValue = document.getElementById("available-balance")
   availableBalanceValue.innerText = value
}

//  function to toggle
function handleToggle(id){
   const forms = document.getElementsByClassName("form")

   for(const form of forms){
      form.style.display = "none"
   }
   document.getElementById(id).style.display = "block"
}
// add money feature 
const validPin = 3230
const transactionData = []
document.getElementById('add-money-btn')
.addEventListener('click', function(e){
  e.preventDefault();
  
//   getting value for bank, accountNuber & pin
  const bank = document.getElementById("bank").value

  const accountNumber = document.getElementById("account-number").value
  
  
  //   string ke int kora amount 
  //   step - 1 for add money 
  const amount = getInputNumber("add-amount")

  if(amount<=0){
   alert("Invalid Amount")
   return;
  }

  
  const pin = getInputNumber("add-pin")

  //   for balance 45000 jeno ammount ta pai

          // step- 2  available-balance
const availableBalance = getInnerText("available-balance")

   //   11 digit er kom hole execute hobe na

  if(accountNumber.length < 11){
    alert("Please provide valid account number")
    // retun dibo karon jeno nicher line gula execute na hoi and jog na kore
    return;
  }

  if(pin !== validPin ){
    alert("Please provide valid pin number")
    return;
  }

// new balance 
// step - 3
const totalnewBalance = amount + availableBalance

// total amount cng korar jonno nav bar ae
// step -4
setInnerText(totalnewBalance)

  // for transection history
  const data = {
   name:"Add Money",
   date: new Date().toLocaleTimeString() // real time dekhanor jonno
  }
  transactionData.push(data)
  
})


// cash Out money feature
document.getElementById('withdraw-money-btn')
.addEventListener("click", function(e){
   e.preventDefault();
//    step -1
   const amount = getInputNumber("withdraw-amount")
   

//    step -2
   const availableBalance = parseInt(document.getElementById('available-balance').innerText)

   if(amount<=0 || amount>availableBalance){
      alert("Invalid Balance")
      return;
   }

//    step-3
   const totalNewBal = availableBalance - amount

//    step - 4
   document.getElementById('available-balance').innerText = totalNewBal

   // for transection history
  const data = {
   name:"Cash Out",
   date: new Date().toLocaleTimeString() // real time dekhanor jonno
  }
  transactionData.push(data)
})

// toggling feature


// add money button
document.getElementById("add-button")
.addEventListener("click", function(){
 
   handleToggle("add-money-parent")

   // for clr section
   const fromBtn = document.getElementsByClassName("form-btn")

   for(const btn of fromBtn){
      btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]")
      btn.classList.add("border-grey-300")
   }
   document.getElementById("add-button").classList.remove("border-grey-300")
   document.getElementById("add-button").classList.add("border-[#0874f2]", "bg-[#0874f20d]")
})

// cash out money
document.getElementById("cashout-button")
.addEventListener("click", function(){
    
  handleToggle("cash-out-parent")

  // for clr section
   const fromBtn = document.getElementsByClassName("form-btn")

   for(const btn of fromBtn){
      btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]")
      btn.classList.add("border-grey-300")
   }
   document.getElementById("cashout-button").classList.remove("border-grey-300")
   document.getElementById("cashout-button").classList.add("border-[#0874f2]", "bg-[#0874f20d]")
    
})

// tranfer money
document.getElementById("transfer-button")
.addEventListener("click", function(){
    

   handleToggle("transfer-money-parent")

   // for clr section
   const fromBtn = document.getElementsByClassName("form-btn")

   for(const btn of fromBtn){
      btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]")
      btn.classList.add("border-grey-300")
   }
   document.getElementById("transfer-button").classList.remove("border-grey-300")
   document.getElementById("transfer-button").classList.add("border-[#0874f2]", "bg-[#0874f20d]")
    
})

// get bonus
document.getElementById("bonus-button")
.addEventListener("click", function(){
    

   handleToggle("bonus-parent")

   // for clr section
   const fromBtn = document.getElementsByClassName("form-btn")

   for(const btn of fromBtn){
      btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]")
      btn.classList.add("border-grey-300")
   }
   document.getElementById("bonus-button").classList.remove("border-grey-300")
   document.getElementById("bonus-button").classList.add("border-[#0874f2]", "bg-[#0874f20d]")
    
})

// pay bill

document.getElementById("bill-button")
.addEventListener("click", function(){
    

   handleToggle("bill-parent")

   // for clr section
   const fromBtn = document.getElementsByClassName("form-btn")

   for(const btn of fromBtn){
      btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]")
      btn.classList.add("border-grey-300")
   }
   document.getElementById("bill-button").classList.remove("border-grey-300")
   document.getElementById("bill-button").classList.add("border-[#0874f2]", "bg-[#0874f20d]")
    
})

// transaction 

document.getElementById("transactions-button")
.addEventListener("click", function(){
    

   handleToggle("transaction-parent")

   // for clr section
   const fromBtn = document.getElementsByClassName("form-btn")

   for(const btn of fromBtn){
      btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]")
      btn.classList.add("border-grey-300")
   }
   document.getElementById("transactions-button").classList.remove("border-grey-300")
   document.getElementById("transactions-button").classList.add("border-[#0874f2]", "bg-[#0874f20d]")
    
})