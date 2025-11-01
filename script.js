let randomVal=Math.ceil(Math.random()*100);

let input=0;
let guess=9;
let displayMessage=document.getElementById("display");

function inputValue(){
  let inputVal = document.getElementById('input').value;//gives the value in the string even if the input is in the number type
  
  input = parseInt(inputVal,10)//convert string to number (10 for decimal)
  
displayMessage.style.color="red";
  if(guess==0){
    if(input==randomVal){
displayMessage.style.color="green";
    displayMessage.innerHTML=
    `Congratulations!<br>(You got in last attempt)`
    }
    else{
   displayMessage.innerHTML=
   `You lost the Number was ${randomVal}`
    }
document.querySelector("button").disabled = true;
    return;
  }
  if(input==randomVal){
displayMessage.style.color="green";
    displayMessage.innerHTML=
    `Congratulations!<br>(You got in ${10-guess} attempts)`;
document.querySelector("button").disabled = true;
    return;
  }
  if(input<randomVal){
      displayMessage.innerHTML=`Your answer is low! Try again. ${guess} attempts remaining.`
  }
  else{
      displayMessage.innerHTML=`Your answer is high! Try again. ${guess} attempts remaining.`
  }
  guess--;
}

function reset() {
  randomVal=
  Math.ceil(Math.random()*100);
  guess=9;
  displayMessage.innerHTML="Value has been reset.\nYou have 10 attempts";
displayMessage.style.color="black";
  document.querySelector("button").disabled = false;
    return;
}