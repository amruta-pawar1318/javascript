const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Enter a number: ", (n) => {
  n = Number(n);
  let fact = 1;

  for (let i = 1; i <= n; i++) {
    fact *= i;
  }

  console.log(`Factorial of ${n} is: ${fact}`);
  readline.close();
});