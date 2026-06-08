// Task 1

var userInput = prompt("Enter your Full Name");
var upperCase = userInput.toUpperCase();
var length = userInput.length;
var replace = userInput.replaceAll(" ","_");
alert(`Uppercase : ${upperCase} \n number of characters : ${length} \n Replaces all spaces with underscores  : ${replace}`)

// Task 2
var num = prompt("Enter Number To convert Into Factorial");
var factorial = 1
for(var i = 1;i<=num;i++){
factorial = factorial * i
}
alert(`Factorial of Number is ${factorial}`);


// Task 3
var userInput = +prompt("Enter Float Value");
var nearest = Math.round(userInput);
var roumdsTwoDecimal = userInput.toFixed(2)
alert(`Rounds to the nearest integer is : ${nearest} \n Rounds to 2 decimal places : ${roumdsTwoDecimal}`);


