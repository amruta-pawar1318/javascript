const number = 5; // game number

const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Guess the number: ", (userGuess) => {
  if (parseInt(userGuess) === number) {
    console.log("Number is matched!");
  } else {
    console.log("Wrong guess, try again!");
  }
  readline.close();
});