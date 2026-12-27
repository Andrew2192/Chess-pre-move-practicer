import { Chess } from 'https://unpkg.com/chess.js@1.4.0/dist/esm/chess.js'

const startButton = document.querySelector('#startButton');

const fenString = 'k7/7R/2K5/8/8/8/8/8 w - - 0 1'
const board = document.querySelector('chess-board');
const game = new Chess(fenString);
const statusElement = document.querySelector('#status');
const fenElement = document.querySelector('#fen');
const pgnElement = document.querySelector('#pgn');
const result = document.querySelector('#result');
const reset = document.querySelector('#reset');
const settingsButton = document.querySelector('#settingsButton');
const closeSettings = document.querySelector('#closeSettings');
const soundToggle = document.querySelector('#soundToggle');

const queue = [];

function showResult(text) {
  result.textContent = text;
  result.hidden = false;
}

//The first setting in the settings interface
function playSound() {
  if (soundToggle.checked) {
    let sound = new Audio('move.mp3');
    sound.play();
  }
}

//A helper function to countdown n number of seconds
function countdown(n, callback) {
  if (n === 0 || n < 0) {
    console.log('moved');
    callback();
    return;
  }
  //Wait exactly 1 (1000ms) second and call countdown again
  setTimeout(() => countdown(n - 1, callback), 1000);
}

settingsButton.addEventListener('click', () => {
  settingsContainer.style.display = 'block';
});

closeSettings.addEventListener('click', () => {
  settingsContainer.style.display = 'none';
});



startButton.addEventListener('click', () => {
  board.setPosition(game.fen());
  console.log('Start button pressed');
  let i = 0;
  //Recursive helper function that calls off each queue element 
  //until the queue lenth is 0 or an illegal move is detected
  function playNextMove() {
    //Checks if any move is left in queue
    if (i >= queue.length) {
      //showResult("Queue over");
      return;
    }
  
    let move = null;
  //Try block implemented if there is an illegal 
  //move or a move that can't be parsed
  try {
      //Makes the player's next move
      move = game.move({
      from: queue[i].source,
      to: queue[i].target,
      promotion: 'q' // NOTE: always promote to a queen for example simplicity
      });
      
      console.log("Place successful");
      board.setPosition(game.fen());
      playSound();
    } catch (err) {
      //If move cannot be parsed
      console.error(err.message);
      showResult(err.message);
      return;
    }

    //Update game status after player's move
    updateStatus();

    //Wait one second, then play black's move
    countdown(1, () => {
      makeRandomMove();
      updateStatus();
      i++;
      countdown(1, playNextMove);
    });
  }

  countdown(1, playNextMove);

});

reset.addEventListener('click', () => {
  console.log('Reset button pressed');
  //reset game to original position
  game.load(fenString);

  //clear queue 
  queue.length = 0;
  
  //clear board
  board.setPosition(game.fen());

  //clear game over message
  result.hidden = true;

  updateStatus();
  
});




board.addEventListener('drag-start', (e) => {
  const {source, piece, position, orientation} = e.detail;

  // do not pick up pieces if the game is over
  if (game.isGameOver()) {
    e.preventDefault();
    return;
  }

  // only pick up pieces for the side to move
  if ((game.turn() === 'w' && piece.search(/^b/) !== -1) ||
      (game.turn() === 'b' && piece.search(/^w/) !== -1)) {
    e.preventDefault();
    return;
  }
});

function makeRandomMove () {
  let possibleMoves = game.moves();

  // game over
  if (possibleMoves.length === 0) {
    return;
  }

  const randomIdx = Math.floor(Math.random() * possibleMoves.length);
  game.move(possibleMoves[randomIdx]);
  board.setPosition(game.fen());
  playSound();
}

board.addEventListener('drop', (e) => {
  const {source, target, setAction} = e.detail;
  console.log("DEBUG");
  console.log("DEBUG");
  console.log("DEBUG");
  console.log(e.detail);

  if (source === target) {
    console.log("QUEUE: " + queue);
    return;
  }

  queue.push({
    source: source,
    target: target
  });

  console.log(queue);
});

function updateStatus () {
  let status = '';

  let moveColor = 'White';
  if (game.turn() === 'b') {
    moveColor = 'Black';
  }

  if (game.isCheckmate()) {
    // checkmate?
    status = `Game over, ${moveColor} is in checkmate.`;
  } else if (game.isDraw()) {
    // draw?
    status = 'Game over, drawn position';
  } else {
    // game still on
    status = `${moveColor} to move`;
    // check?
    if (game.inCheck()) {
      status += `, ${moveColor} is in check`;
    }
  }

  statusElement.innerHTML = status;
  fenElement.innerHTML = game.fen();
  pgnElement.innerHTML = game.pgn();
}

updateStatus();