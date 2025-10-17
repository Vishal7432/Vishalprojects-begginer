// const student = {
//   name: "vishal",
//   age: 21,
//   eng: 90,
//   math: 75,
//   phy: 80,

//   getAvg() {
//     console.log(this);
//     let avg = (this.eng, this.math, this.phy) / 3;
//     console.log(`${this.name} get avg marks = ${avg}`);
//   },
// };

// console.log("hello");
// console.log("hello");
// // let a = 5;

// try {
//   console.log(a);
// } catch (err) {
//   console.log("caught an error.. a is not defined ");
// }
// console.log("hello2");
// console.log("hello2");
// console.log("hello2");

//arrow function
// const sum = (a, b) => {
//   console.log(a + b);
// };

// const cube = (n) => {
//   return n * n * n;
// };

//time function
// console.log("Hi there!");

// setTimeout(() => {
//   console.log("apna college");
// }, 4000);

// console.log("Welcome to");

//setinterval function
// console.log("Hi there!");

// let id = setInterval(() => {
//   console.log("apna college");
// }, 2000);
// console.log(id);
// console.log("Welcome to");
// clearInterval(id);

// this with arrow functions..!
// const student = {
//   name: "Vishal",
//   age: 95,
//   prop: this, //global scope
//   getName: function () {
//     console.log(this);
//     return this.name;
//   },
//   grtMarks: () => {
//     console.log(this); //parent`scope-->window
//     return this.marks;
//   },
// };

// const arrayAvg = (arr) => {
//   let total = 0;
//   for (let number of arr) {
//     total += number;
//   }
//   return total / arr.length;
// };

// let arr = [1, 2, 3, 4, 5, 6];
// console.log(arrayAvg(arr));

// const isEven = (num) => {
//   if (num % 2 == 0) {
//     console.log("Number is even: =", num);
//   } else {
//     console.log("Number is odd: =", num);
//   }
// };
// let num = 5;
// console.log(isEven(num));

// const obj = {
//   message: "Hello, World!",

//   logMessage() {
//     console.log(this.message);
//   },
// };

// setTimeout(obj.logMessage, 1000);

// let length = 4;
// function callback() {
//   console.log(this.length);
// }

// const obj = {
//   length: 5,
//   metho(callback) {
//     callback();
//   },
// };

// obj.metho(callback, 1, 2);

// let arr = [1, 5, 6, 8, 3, 6, 4, 7];
// let min = 1;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] <= min) {
//     min = arr[i];
//   }
// }
// console.log(min);

function getMin(nums) {
  let min = nums.reduce((min, el) => {
    if (min < el) {
      return min;
    } else {
      return el;
    }
  });
  return min;
}

let nums = [10, 20, 30, 40, 5];

let min = nums.reduce((min, el) => {
  if (min < el) {
    return min;
  } else {
    return el;
  }
});

console.log(min);
