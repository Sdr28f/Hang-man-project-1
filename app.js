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

const wordDisplayElement = document.getElementById("word-display-area")
const alphabetContainerElement = document.getElementById("alphabets-container");
const hangManDrawingElement = document.getElementById("HangMan-drawing-container")
const gameStatusElement = document.getElementById("game-status")
const resetBtnElement = document.getElementById("reset-btn")


////////////////** FUNCTIONS **///////////////////////////

