// const car = {
//   name: "BNW",
//   modal: 2009,
//   color: "black",
// };
// console.log(car.name);

// const person = {
//   name: "vidhal",
//   age: 21,
//   city: "lucknow",
// };
// person.city = "New York";
// person.country = "United States";
// console.log(person);

// function print1to5() {
//   for (let i = 0; i <= 5; i++) {
//     console.log(i);
//   }
// }
// print1to5();

// function rollDice() {
//   let rand = Math.floor(Math.random() * 6) + 1;
//   console.log(rand);
// }

// rollDice();

// function printInfo(name, age) {
//   console.log(`${name} age is ${age}.`);
// }
// printInfo("vishal", 21);

// function avg3Num(a, b, c) {
//   console.log((a + b + c) / 3);
// }
// avg3Num(2, 3, 8);

// function printTable(n) {
//   for (let i = n; i <= n * 10; i += n) {
//     console.log(i);
//   }
// }

// printTable(3);

// function isAdult(age) {
//   if (age >= 18) {
//     return "adult";
//   } else {
//     return "not adult";
//   }
//   console.log("be bye");
// }

// function getSum(n) {
//   let sum = 0;
//   for (let i = 1; i <= n; i++) {
//     sum = sum + i;
//   }
//   return sum;
// }

// let str = ["hi", "hello", "bye", "!"];

// function concat(str) {
//   let result = "";

//   for (let i = 0; i < str.length; i++) {
//     result += str[i];
//   }

//   return result;
// }

// function multipleGreet(func, count) { //higher order function
//   for (let i = 1; i <= count; i++) {
//     func();
//   }
// }

// let Greet = function () {
//   console.log("hello");
// };
// multipleGreet(Greet, 100);

// function oddOrEvenFactory(request) {
//   if (request == "odd") {
//     return function (n) {
//       console.log(!(n % 2 == 0));
//     };

//     return odd;
//   } else if (request == "even") {
//     // let even = function (n) {
//     return function (n) {
//       console.log(n % 2 == 0);
//     };

//     return even;
//   } else {
//     console.log("wrong request");
//   }
// }

// let request = "odd"; //even

const calculator = {
  num: 55,
  add: function (a, b) {
    return a + b;
  },
  sub: function (a, b) {
    return a - b;
  },
  mul: function (a, b) {
    return a * b;
  },
};
