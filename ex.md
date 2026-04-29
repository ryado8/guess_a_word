Bind a keyup event to the document that will make a guess.
Only process key presses that are letters. In other words, from a to z.
Once a guess has been made, update the UI accordingly, both the "Word:" blanks and "Guesses" container.
If the guess was not a match, update the class name on the apples container to change the count of apples.
If the letter has already been guessed, ignore it.
If the game is over, display a message and a link to start a new game. Unbind the keyup event.
If the game has been won, display a win message and update the background by adding a "win" class to document.body.
If the game has been lost, display a losing message and update the background by adding a "lose" class to document.body.
When the "Play another" button is clicked, instantiate a new game. The class on the apples container gets reset to show six apples again.