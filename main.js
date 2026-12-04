/*var userAge = prompt(`enter ur age`);
var userName = prompt(`enter ur name`);
var year = 2026 - userAge;

  console.log(
    `Hello ${userName}! You are ${userAge} years old and you were born around ${year}`,
  );



var CurrencyEGP = Number(prompt("enter a number"));
var USD = 47.22;
var EUR = 54.35;
var GBP = 61.95;
var convertEgpToDollar = CurrencyEGP / USD;
var convertEgpToEuro = CurrencyEGP / EUR;
var convertEgpToGP = CurrencyEGP / GBP;
console.log(
  `${CurrencyEGP} EGP = $${convertEgpToDollar.toFixed(2)} USD,
   €${convertEgpToEuro.toFixed(2)} EUR,
   £${convertEgpToGP.toFixed(2)} GBP`,
);

var userNumber=Number(prompt(`enter ur number`));
if(userNumber % 2 === 0){
    console.log(`${userNumber} is an even number` )
}
else{
    console.log(`${userNumber} is an odd number`)
}
    
    var hours=8;
if (hours >= 0 && hours <= 11) {
  console.log("Good morning!");
} else if (hours >= 12 && hours <= 17) {
  console.log("Good afternoon!");
} else if (hours >= 18 && hours <= 23) {
  console.log("Good evening!");
} else {
  console.log("Invalid hour");
}

var score1=Number(prompt(`enter ur grade1 `));
var score2=Number(prompt(`enter ur grade2 `));
var score3=Number(prompt(`enter ur grade3 `));
var avg= (score1+score2+score3)/3;
if(avg>= 50){
    console.log(`Average: ${avg.toFixed(2)}, Status: Pass`)
}
else{
    console.log(`Average: ${avg.toFixed(2)}, Status: fail`)
}
    
    var number1=Number(prompt(`enter a number`));
    var number2=Number(prompt(`enter a number`));
    var operator1 = prompt("Enter operator (+, -, *, /):");
   switch(operator1){
    case"+":
    console.log(`${number1} + ${number2} = ${number1 + number2}`);
    break;
    case"-":
    console.log(`${number1} - ${number2} = ${number1 - number2}`);
    break;
    case"*":
    console.log(`${number1} * ${number2} = ${number1 * number2}`);
    break;
    case"/":
    console.log(`${number1} / ${number2} = ${number1 / number2}`);
    break;
    default:
        console.log(wrongoperator);
        break;
   }
         
        var num=Number(prompt(`enter ur number`));
        for( var x=1;x<=10;x++){
            console.log(`${num}*${x}=${num*x}`)
        }
            


for (var num=2;num<=10;num+=2){
    console.log(num)
}
   
   var x=1;
   for(var y=1;y<=5;y++){
    x*=y
   }
   console.log(x)
   

   var n=1;
   while(n*n<=50){
    n++;
   }
   console.log(n);
    
   var number1=Number(prompt(`enter ur num1`));
   var number2=Number(prompt(`enter ur num2`));
   var x=number1;
   number1=number2;
   number2=x;
   
   console.log(`num1:${number1},num2:${number2}`)
  
  var userAge=Number(prompt("enter ur age"));
  var ticketStatus=prompt("yes or no");
  var hasTicket=Boolean(ticketStatus ==="yes");
  if(userAge>=18 || hasTicket ){
    console.log(`Access granted: true`)
  }else{
    console.log(`Access granted: false`)
  }

var a = Number(prompt("enter ur number"));
var b = Number(prompt("enter ur number"));
var c = Number(prompt("enter ur number"));
if (a >= b) {
  if (a >= c) {
    console.log(`Largest number is: ${a}`);
  } else {
    console.log(`Largest number is: ${c}`);
  }
} else {
  if (b >= c) {
    console.log(`Largest number is: ${b}`);
  } else {
    console.log(`Largest number is: ${c}`);
  }
}

var hours = Number(prompt("enter ur hour"));
var rate = Number(prompt("enter ur rate"));
var regularPay;
var overtimePay;

if (hours > 40) {
  var overtimeHours = hours - 40;
  regularPay = 40 * rate;
  overtimePay = overtimeHours * rate * 1.5;

  console.log(
    `Regular: $${regularPay}, Overtime: $${overtimePay}, Total: $${regularPay + overtimePay}`,
  );
} else {
  regularPay = hours * rate;
  overtimePay = 0;

  console.log(
    `Regular: $${regularPay}, Overtime: $${overtimePay}, Total: $${regularPay + overtimePay}`,
  );
}

var weight = Number(prompt("enter ur weight"));
var height = Number(prompt("enter ur height"));
var bmi = weight / (height ** 2);

if (bmi >= 30) {
  console.log(`BMI: ${bmi.toFixed(2)} - Obese`);
} else if (bmi >= 25) {
  console.log(`BMI: ${bmi.toFixed(2)} - Overweight`);
} else if (bmi >= 18.5) {
  console.log(`BMI: ${bmi.toFixed(2)} - Normal weight`);
} else {
  console.log(`BMI: ${bmi.toFixed(2)} - Underweight`);
}

var amount = Number(prompt("enter ur amount"));
var totatTax = amount * 0.1;
if (amount > 100) {
  var Discount = totatTax * 0.5;
  console.log(
    `Subtotal: $${amount}, Tax: $${totatTax}, Discount: $${Discount}, Final: $${amount + totatTax - Discount}`,
  );
} else {
  Discount = 0;
  console.log(
    `Subtotal: $${amount}, Tax: $${totatTax}, Discount: $${Discount}, Final: $${amount + totatTax }`,
  );
}
    
  
   var currentBalance = 500;
var opertion = prompt("enter ur operation (1:Balance, 2:Withdraw, 3:Deposit)");

   switch(opertion){
    case"1":
    console.log(`Your balance is: $${currentBalance}`);
    break;
    case"2":
    var amount=Number(prompt("enter ur amount"))
    totalAmount=amount-currentBalance;
    console.log(`Withdrew $${amount}. New balance: $${totalAmount}`)
    break;
      case"3":
    var amount=Number(prompt("enter ur amount"))
    totalAmount=currentBalance+amount;
    console.log(`Deposit $${amount}. New balance: $${totalAmount}`)
    break;
    default:
    console.log("Invalid operation");
   }


for (var x = 1; x <= 100; x++) {
  if (x % 3 === 0 && x % 5 === 0) {
    console.log("FizzBuzz");
  } else if (x % 3 === 0) {
    console.log("Fizz");
  } else if (x % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(x);
  }
}
  
var rows = Number(prompt("Enter number of rows"));

for (var x = 1; x <= rows; x++) {
  var line = "";
  for (var y = 1; y <= x; y++) {
    line += "*";
  }
  console.log(line);
}


*/
var num = prompt("Enter a number:");
var sum = 0;

for (var x = 0; x < num.length; x++) {
  sum += Number(num[x]);
}

console.log(`Sum of digits: ${sum}`);
