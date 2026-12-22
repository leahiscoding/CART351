window.onload = function(){

// Global Variables
// Denial
let denialBackground = document.querySelector(".denial")
let denialEnter = document.getElementById("denialA")
let denialLineA = document.getElementById("denialB")
let denialLineB = document.getElementById("denialC")
let denialLineC = document.getElementById("denialD")
let denialLineD = document.getElementById("denialE")
let meditateA = document.getElementById("mediA")
let meditateB = document.getElementById("mediB")
let denialcircle = document.querySelector("#denialCircle")
let nextButtonA = document.getElementById("denialNextButton")
// Anger
let angerBackground = document.querySelector(".anger")
let angercircle = document.querySelector(".angerCircle")
let angerLineA = document.getElementById("angerA")
let angerLineB = document.getElementById("angerB")
let angerLineC = document.getElementById("angerC")
let angerLineD = document.getElementById("angerD")
let angerLineE = document.getElementById("angerE")
let colorpicker = document.getElementById("colorPicker")
let colorDots = document.querySelectorAll(".colorDot")
let nextButtonB = document.getElementById("angerNextButton")
// Bargaining
let bargainingBackground = document.querySelector(".bargaining")
let bargainingcircle = document.querySelector(".bargainingCircle")
let bargainingLineA = document.getElementById("bargainingA")
let bargainingLineB = document.getElementById("bargainingB")
let bargainingLineC = document.getElementById("bargainingC")
let bargainingLineD = document.getElementById("bargainingD")
let bargainingLineE = document.getElementById("bargainingE")
let wordpicker = document.getElementById("wordpicker")
let nextButtonC = document.getElementById("bargainingNextButton")
// Depression
let depressionBackground = document.querySelector(".depression")
let depressioncircle =document.querySelector(".depressionCircle")
let depressionLineA =document.getElementById("depressionA")
let depressionLineB = document.getElementById("depressionB")
let depressionLineC = document.getElementById("depressionC")
let depressionLineD = document.getElementById("depressionD")
let depressionLineE = document.getElementById("depressionE")
let messagesender = document.getElementById("messageSender")
let nextButtonD = document.getElementById("depressionNextButton")
// Acceptance
let acceptanceBackground = document.querySelector(".acceptance")
let acceptancecircle = document.querySelector(".acceptanceCircle")
let acceptanceLineA = document.getElementById("acceptanceA")
let acceptanceLineB = document.getElementById("acceptanceB")
let acceptanceLineC = document.getElementById("acceptanceC")
let acceptanceLineD = document.getElementById("acceptanceD")
let acceptanceLineE = document.getElementById("acceptanceE")
// *
let exitButton = document.querySelector("#d")
let exitMain = document.querySelector("#exitExplain")
let backButtonC = document.querySelector("#backC")
// *


// I got help with AI(google search) for this part xp
const minMs = 7000;
const maxMs = 10000;
const randomDelay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;

// Denial Display 
function switchToDenialA(){
    if (denialEnter.style.display !== "none"){
        denialEnter.style.display = "none";
        denialLineA.style.display = "block";
    }
}

function switchToDenialB(){
    if (denialLineA.style.display !== "none"){
        denialLineA.style.display = "none";
        denialLineB.style.display = "block";
    }
}

function switchToDenialC(){
    if (denialLineB.style.display !== "none"){
        denialLineB.style.display = "none";
        denialLineC.style.display = "block";
    }
}

function switchToDenialD(){
    if (denialLineC.style.display !== "none"){
        denialLineC.style.display = "none";
        denialLineD.style.display = "block";
    }
}


function switchToMeditateA(){
    if(denialLineD.style.display !=="none"){
        denialLineD.style.display ="none"
        denialcircle.style.display="none"
        meditateA.style.display ="block"
    }
}

function switchToMeditateB(){
    if(meditateA.style.display !=="none"){
        meditateA.style.display ="none"
        meditateB.style.display = "block"
    }
}

// Nextpage Display
// *
function showNextButtonA(){
    if(meditateB.style.display !=="none"){
        nextButtonA.style.display ="block"
    }
}

// *
function startDenial(){
    let switchFunctionsDenial = [switchToDenialA,switchToDenialB,switchToDenialC,switchToDenialD,switchToMeditateA,switchToMeditateB,showNextButtonA]
    let i=0;
    let refDenial = setInterval(function(){

      switchFunctionsDenial[i]();
        i++;
      if(i===switchFunctionsDenial.length ){
        clearInterval(refDenial);
      }


    },randomDelay)
}
// *

// Actual Function
function switchToNextPageA(){
    if(denialBackground.style.display !=="none"){
        nextButtonA.style.display ="none"
        meditateB.style.display ="none"
        denialBackground.style.display ="none"
        angerBackground.style.display ="block"
        angercircle.style.display="block"
        angerLineA.style.display= "block"
        // *
        startAnger()
    }
}

// *
function startAnger(){
    let switchFunctionsAnger = [switchToAngerA,switchToAngerB,switchToAngerC,switchToAngerD,switchToColorPicker]
    let i=0;
    let refAnger = setInterval(function(){

      switchFunctionsAnger[i]();
        i++;
      if(i===switchFunctionsAnger.length ){
        clearInterval(refAnger);
      }


    },randomDelay)
}
// *

function switchToAngerA(){
    if(angerLineA.style.display==="block"){
        angerLineA.style.display="none"
        angerLineB.style.display="block"
    }
}

function switchToAngerB (){
    if(angerLineB.style.display==="block"){
        angerLineB.style.display="none"
        angerLineC.style.display="block"
    }
}

function switchToAngerC(){
    if(angerLineC.style.display==="block"){
        angerLineC.style.display="none"
        angerLineD.style.display="block"
    }
}

function switchToAngerD(){
    if(angerLineD.style.display==="block"){
        angerLineD.style.display="none"
        angerLineE.style.display="block"
    }
}

function switchToColorPicker(){
    if(angerLineE.style.display==="block"){
        angerLineE.style.display="none"
        angercircle.style.display="none"
        // *
        colorpicker.style.display="flex"
    }
}

// *

// *
function pickColor(event){
    let dot = event.currentTarget
    let pickedDots = document.querySelectorAll(".colorDot.picked")

    if(dot.classList.contains("picked")){
        dot.classList.remove("picked")
    }
    else if(pickedDots.length < 3){
        dot.classList.add("picked")
    }
}

// *
function switchToNextPageB(){
    if(angerBackground.style.display !=="none"){
        colorpicker.style.display ="none"
        angerBackground.style.display ="none"
        bargainingBackground.style.display ="block"
        bargainingcircle.style.display="block"
        bargainingLineA.style.display= "block"
        startBargaining()
    }
}

function startBargaining(){
    let switchFunctionsBargaining = [switchToBargainingA,switchToBargainingB,switchToBargainingC,switchToBargainingD,switchToWordPicker]
    let i=0;
    let refBargaining = setInterval(function(){

      switchFunctionsBargaining[i]();
        i++;
      if(i===switchFunctionsBargaining.length ){
        clearInterval(refBargaining);
      }


    },randomDelay)
}

// *
function switchToBargainingA(){
    if(bargainingLineA.style.display==="block"){
        bargainingLineA.style.display="none"
        bargainingLineB.style.display="block"
    }
}

function switchToBargainingB(){
    if(bargainingLineB.style.display==="block"){
        bargainingLineB.style.display="none"
        bargainingLineC.style.display="block"
    }
}

function switchToBargainingC(){
    if(bargainingLineC.style.display==="block"){
        bargainingLineC.style.display="none"
        bargainingLineD.style.display="block"
    }
}

function switchToBargainingD(){
    if(bargainingLineD.style.display==="block"){
        bargainingLineD.style.display="none"
        bargainingLineE.style.display="block"
    }
}

function switchToWordPicker(){
    if(bargainingLineE.style.display==="block"){
        bargainingLineE.style.display="none"
        bargainingcircle.style.display="none"
        wordpicker.style.display="flex"
    }
}

// *
function switchToNextPageC(){
    if(bargainingBackground.style.display !=="none"){
        wordpicker.style.display ="none"
        bargainingBackground.style.display ="none"
        depressionBackground.style.display ="block"
        depressioncircle.style.display="block"
        depressionLineA.style.display= "block"
        startDepression()
    }
}

function startDepression(){
    let switchFunctionsDepression = [switchToDepressionA,switchToDepressionB,switchToDepressionC,switchToDepressionD,switchToMessageSender]
    let i=0;
    let refDepression = setInterval(function(){

      switchFunctionsDepression[i]();
        i++;
      if(i===switchFunctionsDepression.length ){
        clearInterval(refDepression);
      }


    },randomDelay)
}

function switchToDepressionA(){
    if(depressionLineA.style.display==="block"){
        depressionLineA.style.display="none"
        depressionLineB.style.display="block"
    }
}

function switchToDepressionB(){
    if(depressionLineB.style.display==="block"){
        depressionLineB.style.display="none"
        depressionLineC.style.display="block"
    }
}

function switchToDepressionC(){
    if(depressionLineC.style.display==="block"){
        depressionLineC.style.display="none"
        depressionLineD.style.display="block"
    }
}

function switchToDepressionD(){
    if(depressionLineD.style.display==="block"){
        depressionLineD.style.display="none"
        depressionLineE.style.display="block"
    }
}

function switchToMessageSender(){
    if(depressionLineE.style.display==="block"){
        depressionLineE.style.display="none"
        depressioncircle.style.display="none"
        messagesender.style.display="flex"
    }
}

// *
function switchToNextPageD(){
    if(depressionBackground.style.display !=="none"){
        messagesender.style.display ="none"
        depressionBackground.style.display ="none"
        acceptanceBackground.style.display ="block"
        acceptancecircle.style.display="block"
        acceptanceLineA.style.display= "block"
        startAcceptance()
    }
}

function startAcceptance(){
    let switchFunctionsAcceptance = [switchToAcceptanceA,switchToAcceptanceB,switchToAcceptanceC,switchToAcceptanceD]
    let i=0;
    let refAcceptance = setInterval(function(){

      switchFunctionsAcceptance[i]();
        i++;
      if(i===switchFunctionsAcceptance.length ){
        clearInterval(refAcceptance);
      }


    },randomDelay)
}

function switchToAcceptanceA(){
    if(acceptanceLineA.style.display==="block"){
        acceptanceLineA.style.display="none"
        acceptanceLineB.style.display="block"
    }
}

function switchToAcceptanceB(){
    if(acceptanceLineB.style.display==="block"){
        acceptanceLineB.style.display="none"
        acceptanceLineC.style.display="block"
    }
}

function switchToAcceptanceC(){
    if(acceptanceLineC.style.display==="block"){
        acceptanceLineC.style.display="none"
        acceptanceLineD.style.display="block"
    }
}

function switchToAcceptanceD(){
    if(acceptanceLineD.style.display==="block"){
        acceptanceLineD.style.display="none"
        acceptanceLineE.style.display="block"
    }
}
// *

// *
function switchToExit(){
    if(exitMain.style.display !== "block"){
        exitButton.style.display="none";
        exitMain.style.display="block";
    }
}

// *
function switchBackFromExit(){
    exitMain.style.display="none";
    exitButton.style.display="block";
}

exitButton.addEventListener("click",switchToExit)
backButtonC.addEventListener("click",switchBackFromExit)
// *

nextButtonA.addEventListener("click",switchToNextPageA)
// *
nextButtonB.addEventListener("click",switchToNextPageB)
nextButtonC.addEventListener("click",switchToNextPageC)
nextButtonD.addEventListener("click",switchToNextPageD)

// *
colorDots.forEach(function(dot){
    dot.addEventListener("click",pickColor)
})
// *

// *
startDenial()

}
