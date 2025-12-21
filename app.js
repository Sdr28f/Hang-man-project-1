//////////////////  CONSTANT  //////////////////////////

const WORD_lIST = ['vampire','toyota','honda','nissan','dodge','mercedes'];
const HANGMAN_BODYPARTS = ['head','body','left-arm','right-arm','left-leg','right-leg'];

/////////////////  VARIABLES  ////////////////////////////

let hiddenWord = '';
let incorrectGuesses = 0;
let attemptHistory = [];
let visibleWordPattern = [];

//////////////// *** CACHING *** /////////////////////////
const lifeBarTrackerElement = document.getElementById("lives-lost")
const wordDisplayElement = document.getElementById("word-display-area")
const alphabetContainerElement = document.getElementById("alphabets-container");
const hangManDrawingElement = document.getElementById("HangMan-drawing-container")
const gameStatusElement = document.getElementById("game-status")
const resetBtnElement = document.getElementById("reset-btn")


////////////////** FUNCTIONS **///////////////////////////
//so i need a function which select a random word from given words in Array. (done)
// i need a function which can tell player if the letter chosen by him is correct or not.
// i need a function which can update the drawing of hangman
// i need a function which gives the option of resarting the game.  (done)
// i need a function which works when the player clicks on the alphabets and also update the dash if the letter chosen is correct .


function gameStartup(){
    incorrectGuesses = 0;
    attemptHistory = [];
    hiddenWord = '';

    const totalWords = WORD_lIST.length;
    const randomSelection = Math.floor(Math.random() * totalWords );
    hiddenWord = WORD_lIST[randomSelection].toUpperCase();

    console.log('The hiddenWord is:'+ hiddenWord)

    visibleWordPattern = hiddenWord.split('').map( letter => '_');

    for( let btn of allButtons){
        btn.disabled = false;
    }

    syncHtmlWithVar()
}

function syncHtmlWithVar(){
    wordDisplayElement.textContent = visibleWordPattern.join(" ")
    lifeBarTrackerElement.textContent = 6-incorrectGuesses;
}

function gameFeedbackMessage(feedback){
      gameStatusElement.textContent = feedback;
}
function checkWinLoss(){
    let dashComplete = true;

    for(let letter of visibleWordPattern){
        if(letter === "_"){
            dashComplete = false;
        }
    }
    if(dashComplete === true){
            gameFeedbackMessage("you won")
        }

        else if(incorrectGuesses === 6){
            gameFeedbackMessage("Game Over!!!")
        }
}

function analyzePlayerChoice(inputbutton){
    let guessWord = inputbutton.toUpperCase();
    let correctPattern = false;

    for( let i = 0; i < hiddenWord.length; i++){
        
        if(guessWord === hiddenWord[i]){
            console.log("Correct letter")
            correctPattern = true;

            visibleWordPattern[i] = guessWord;

        }
    }
    if(correctPattern === false){
        console.log("Wrong Letter !!!")

        incorrectGuesses++;
    }
    syncHtmlWithVar()
    checkWinLoss()
}

////////////////// EVENT-LISTENER ////////////////////////

const allButtons = alphabetContainerElement.querySelectorAll('.guess-button');

for(let btn of allButtons){
    
    btn.addEventListener('click',function(event){

        let inputbutton = event.target.getAttribute('data-letter');

        analyzePlayerChoice(inputbutton)

        event.target.disabled = true;


    });
}
resetBtnElement.addEventListener('click',function(){
    gameStartup();
    gameFeedbackMessage("");
});

gameStartup();



    
  