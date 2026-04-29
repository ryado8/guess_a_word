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
    if (!/^[a-z]$/.test(char) || this.lettersGuessed.includes(char)) return;

    if (this.word.includes(char)) {
      this.word.forEach((character, idx) => {
        if (character === char) this.spaces[idx] = char;
      })
    } else {
      this.incorrectGuesses++;
    }
    this.lettersGuessed.push(char);
  }

  showState() {
    console.log(`
      word: ${this.word.join(',')}
      spaces: ${this.spaces.join(',')}
      incorrectGuesses: ${this.incorrectGuesses}
      lettersGuessed: ${this.lettersGuessed.join(',')}
      hasWon: ${this.hasWon()}
      hasLost: ${this.hasLost()}
                 `)
  }
}

let game = new Game();
