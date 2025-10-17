// let num = 50;
// if (num % 10 == 0) {
//   console.log("number is Good !");
// } else {
//   console.log("number is Bad !");
// }

// let name = prompt("enter your name ");
// let age = prompt("enter your age");
// let mgs = name + " is " + age + " year old";
// alert(mgs);

// let month = 25;
// switch (month) {
//   case 1:
//     console.log("Janury, February, March");
//     break;
//   case 2:
//     console.log("April, May, June");
//     break;
//   case 3:
//     console.log("july, August, Septembar");
//     break;
//   case 4:
//     console.log("Octobar, Navembar, Desembar");
//     break;
//   default:
// //     console.log("undefined months");
// }

// let msg = "    help!   ";
// let newMsg = msg.trim();
// console.log(newMsg);
// console.log(newMsg.toUpperCase());

// let name = "VishalGupta";
// console.log(name.slice(4, 9));
// console.log(name.indexof("al"));

// let arr = [7, 9, 0, -2];
// let n = 3;
// let ans = arr.slice(arr.length - n);
// console.log(ans);

// let str = prompt("please enter a string");
// if (str.length == 0) {
//   console.log("string is empty");
// } else {
//   console.log("sring is not empty");
// }

// let str = "VISHAL GUPTA";
// let idx = 3;
// if (str[idx] == str[idx].toLowerCase()) {
//   console.log("character is lowercase");
// } else {
//   console.log("character is not lowercase");
// }

// let str = prompt("please enter a string");
// console.log("original string:" + str());
// console.log("string without spaces:" + str.trim());

// let arr = ["hello", "a", 23, 64, 99, -6];
// let item = 64;
// if (arr.indexOf(item) != -1) {
//   console.log("element exists in array");
// } else {
//   console.log("element doesn`t exist in array");
// }

// let heros = [
//   ["ironman", "spiderman", "thor"],
//   ["superman", "wonder woman", "flas"],
// ];

// for (let i = 0; i < heros.length; i++) {
//   console.log(i, heros[i], heros[i].length);
//   for (let j = 0; j < heros[i].length; j++) {
//     console.log(`j=${j}, ${heros[i][j]}`);
//   }
// }

let todo = [];

let req = prompt("please enter your requsts");

while (true) {
  if (req == "quit") {
    console.log("quiting app");
    break;
  }

  if (req == "list") {
    console.log("-------------");
    for (let i = 0; i < todo.length; i++) {
      console.log(i, todo[i]);
    }
    console.log("-------------");
  } else if (req == "add") {
    let task = prompt("please enter the task you want to add");
    todo.push(task);
    console.log("task added");
  } else if (req == "delete") {
    let idx = prompt("please enter the task index");
    todo.splice(idx, 1);
    console.log("task delete");
  } else {
    console.log("wrong request");
  }

  req = prompt("please enter your requsts");
}
