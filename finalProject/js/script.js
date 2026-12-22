window.onload = function (){


let enterpage = document.querySelector(".enterScreen")
let lovelyBones = document.querySelector(".lovelyBones")
let lovelyBonesTextA = document.querySelector("#part1")
let lovelyBonesTextB = document.querySelector("#part2")
let sunOne = document.querySelector("#sunA")
let sunTwo = document.querySelector("#sunB")
let menu = document.querySelector(".menuScreen")
let buttonA = document.querySelector("#a")
let buttonB = document.querySelector("#b")
let buttonC = document.querySelector("#c")
let exitButton = document.querySelector("#d")
let aboutBackground = document.querySelector(".backgroundA")
let helpBackground = document.querySelector(".backgroundB")
let exitMain = document.querySelector("#exitExplain")
let helpMain = document.querySelector("#helpResource")
// *
let backButtonA = document.querySelector("#backA")
let backButtonB = document.querySelector("#backB")
let backButtonC = document.querySelector("#backC")
// *


// I got help with AI(google search) for this part xp
const minMs = 3000;
const maxMs = 5000;
const randomDelay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;


function switchA(){
    if(enterpage.style.display !== "none"){
        enterpage.style.display = "none";
        lovelyBones.style.display = "block";
    }
}

function switchB(){
    if (lovelyBonesTextA && sunOne.style.display !== "none"){
        lovelyBonesTextA.remove();
        sunOne.remove();
        lovelyBonesTextB.style.display = "flex";
        sunTwo.style.display = "block";
        
    }
}

function switchC(){
    if(lovelyBonesTextB && sunTwo.style.display !== "none"){
        lovelyBonesTextB.style.display = "none";
        sunTwo.style.display = "none";
        menu.style.display ="block";
        buttonA.style.display = "block";
        buttonB.style.display = "block";
        buttonC.style.display = "block";
        exitButton.style.display ="block";
    }
}

function switchToAbout(){
    if(menu !== "none")
        menu.style.display="none";
        buttonA.style.display="none";
        buttonB.style.display="none";
        buttonC.style.display="none";
        exitButton.style.display="none";
        aboutBackground.style.display="block"
}

function switchToEnter(){
    if(menu !== "none")
        menu.style.display="none";
        buttonA.style.display="none";
        buttonB.style.display="none";
        buttonC.style.display="none";
        exitButton.style.display="none";
        enterBackground.style.display="block"
}

function switchToHelp(){
    if(menu !== "none")
        menu.style.display="none";
        buttonA.style.display="none";
        buttonB.style.display="none";
        buttonC.style.display="none";
        exitButton.style.display="none";
        helpBackground.style.display="block";
}

// *
function switchToExit(){
    if(menu.style.display !== "none"){
        menu.style.display="none";
        buttonA.style.display="none";
        buttonB.style.display="none";
        buttonC.style.display="none";
        exitButton.style.display="none";
        exitMain.style.display="block";
    }
}

// *
function switchBackToMenu(){
    aboutBackground.style.display="none";
    helpBackground.style.display="none";
    exitMain.style.display="none";
    menu.style.display="block";
    buttonA.style.display="block";
    buttonB.style.display="block";
    buttonC.style.display="block";
    exitButton.style.display="block";
}
// *

function switchToMain(){
    window.location.href="main.html"
}

buttonA.addEventListener("click",switchToAbout)
buttonC.addEventListener("click",switchToHelp)
buttonB.addEventListener("click",switchToMain)
exitButton.addEventListener("click",switchToExit)
// *
backButtonA.addEventListener("click",switchBackToMenu)
backButtonB.addEventListener("click",switchBackToMenu)
backButtonC.addEventListener("click",switchBackToMenu)
// *

let switchFunctionsA = [switchA,switchB,switchC]
let i=0;
let refB = setInterval(function(){

  switchFunctionsA[i]();
    i++;
  if(i===switchFunctionsA.length ){
    clearInterval(refB);
  }


},randomDelay)

};