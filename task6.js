const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let gameNumber = 18;

rl.question("Guess the number: ", (guess) => {
  if (Number(guess) === gameNumber) {
    console.log("Your guess is right");
  } else {
    console.log("Wrong guess");
  }
  rl.close();
});
