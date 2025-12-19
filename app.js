//////////////////  CONSTANT  //////////////////////////

const WORD_lIST = ['vampire','toyota','honda','nissan','dodge','mercedes'];
const ALPHABET = "ABCDEFGHIMNOPQRSTUVWXYZ";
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
    hiddenWord = WORD_lIST[randomSelection];

    visibleWordPattern = hiddenWord.split('').map( letter => '_');
}

function syncHtmlWithVar(){
    wordDisplayElement.textContent = visibleWordPattern.join(" ")
    lifeBarTrackerElement.textContent = incorrectGuesses;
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

    
  