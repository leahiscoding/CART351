window.onload = function(){

let firstStage = document.querySelector(".stageA")
let textBox = document.querySelector(".firstText")
let textA = document.getElementById("A")
let textB = document.getElementById("B")
let textC = document.getElementById("C")
let textD = document.getElementById("D")
let A = document.querySelector("#circleA")
let B = document.querySelector("#circleB")
let C = document.querySelector("#circleC")
let D = document.querySelector("#circleD")
let enterPage = document.querySelector(".welcomePage")
let c1 = document.getElementById("circle1")
let c2 = document.getElementById("circle2")
let c3 = document.getElementById("circle3")
// *
let username = document.getElementById("uname")
let welcomeNextButton = document.getElementById("welcomeNextButton")
// *

// I got help with AI(google search) for this part xp
const minMs = 6000;
const maxMs = 10000;
const randomDelay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;


function switchToB(){
    if (A.style.display !== "none"){
        A.style.display = "none"
        B.style.display ="block"
        textA.style.display ="none"
        textB.style.display= "block"
    }

}

function switchToC(){
    if (B.style.display !== "none"){
        B.style.display = "none"
        C.style.display ="block"
        textB.style.display ="none"
        textC.style.display= "block"
    }

}
function switchToD(){
    if (C.style.display !== "none"){
        C.style.display = "none"
        D.style.display ="block"
        textC.style.display ="none"
        textD.style.display= "block"
    }

}

function switchToMain(){
    if (D.style.display !=="none"){
        D.style.display ="none"
        textD.style.display="none"
        enterPage.style.display ="block"
        c1.style.display="block"
        c2.style.display="block"
        c3.style.display="block"
    }
}


// *
function switchToBody(){
    if(username.checkValidity()){
        window.location.href = "body.html"
    }
    else{
        username.reportValidity()
    }
}

welcomeNextButton.addEventListener("click",switchToBody)
// *


let switchFunctionsB = [switchToB,switchToC,switchToD,switchToMain]
let i=0;
let refB = setInterval(function(){

  switchFunctionsB[i]();
    i++;
  if(i===switchFunctionsB.length ){
    clearInterval(refB);
  }


},randomDelay)
}