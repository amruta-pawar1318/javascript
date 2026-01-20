const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Enter a number: ", (n) => {
  let marks = [];

  for (let i = 1; i <= Number(n); i++) {
    marks[i - 1] = i;
  }

  console.log(marks);
  readline.close();
});