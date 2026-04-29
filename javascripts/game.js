class Game {
  static words = ['apple', 'banana', 'orange', 'pear'];
  static maxGuesses = 6;

  constructor() {
    this.lettersGuessed = [];
    this.incorrectGuesses = 0;
    this.word = Game.getRandomWord();
    if (!this.word) throw new Error("Out of words!");

    this.word = this.word.split('');
    this.spaces = new Array(this.word.length).fill(' ');
  }

  static getRandomWord() {
    if (Game.words.length === 0) return undefined;
    const wordIndex = Math.floor(Math.random() * Game.words.length);
    return Game.words.splice(wordIndex, 1)[0];
  }

  hasWon() { return this.word.join('') === this.spaces.join('') }
  hasLost() { return this.incorrectGuesses >= Game.maxGuesses }

  makeGuess(char) {
    char = char.toLowerCase();
    if (!/^[a-z]$/.test(char) || this.lettersGuessed.includes(char)) return false;

    if (this.word.includes(char)) {
      this.word.forEach((character, idx) => {
        if (character === char) this.spaces[idx] = char;
      })
    } else {
      this.incorrectGuesses++;
    }
    this.lettersGuessed.push(char);
    return true;
  }
}

class GameUI {
  constructor() {
    this.body = document.querySelector('body');
    this.message = document.getElementById('message');
    this.letters = document.getElementById('spaces');
    this.guesses = document.getElementById('guesses');
    this.apples = document.getElementById('apples');
    this.replay = document.getElementById('replay');

    try {
      this.game = new Game();
    } catch (error) {
      this.displayMessage("Sorry, I've run out of words!");
      this.hideReplayLink();
      return;
    }
    this.init();
  }

  handleKeyUp = e => {
    if (this.game.makeGuess(e.key)) {
      this.updateLetters();
      this.updateGuesses();
      this.updateApples();
    }

    if (this.game.hasWon()) {
      this.win();
    } else if (this.game.hasLost()) {
      this.lose();
    }
  }

  bind() { document.addEventListener('keyup', this.handleKeyUp); }
  unbind() { document.removeEventListener('keyup', this.handleKeyUp); }

  displayMessage(message) { this.message.textContent = message; }
  showReplayLink() { this.replay.classList.add('visible'); }
  hideReplayLink() { this.replay.classList.remove('visible'); }
  resetApples() { this.apples.removeAttribute('class'); }
  clearMessage() { this.message.textContent = ''; }
  clearBackground() { this.body.classList.remove('win', 'lose'); }

  clearGuesses() {
    [...this.guesses.querySelectorAll('span')].forEach(span => span.remove());
  }

  clearLetters() {
    [...this.letters.querySelectorAll('span')].forEach(span => span.remove());
  }

  updateLetters() {
    let answer = this.letters.querySelectorAll('span');
    this.game.spaces.forEach((space, idx) => {
      if (space !== ' ') answer[idx].textContent = space;
    })
  }

  updateGuesses() {
    const span = document.createElement('span');
    span.textContent = this.game.lettersGuessed.at(-1);
    this.guesses.appendChild(span);
  }

  updateApples() {
    this.apples.className = `guess_${this.game.incorrectGuesses}`;
  }

  renderLetters() {
    for (let idx = 0; idx < this.game.spaces.length; idx += 1) {
      const span = document.createElement('span');
      this.letters.appendChild(span);
    }
  }

  win() {
    this.unbind();
    this.displayMessage("You won!");
    this.showReplayLink();
    this.body.classList.add('win');
  }

  lose() {
    this.unbind();
    this.displayMessage("Sorry, you lost!");
    this.showReplayLink();
    this.body.classList.add('lose');
  }

  init() {
    this.bind();
    this.resetApples();
    this.hideReplayLink();
    this.clearGuesses();
    this.clearLetters();
    this.renderLetters();
    this.clearMessage();
    this.clearBackground();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new GameUI();

  document.querySelector('#replay').addEventListener('click', e => {
    e.preventDefault();
    new GameUI();
  })
})
