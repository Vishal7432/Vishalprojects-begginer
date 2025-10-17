// 1- Write a JavaScript function that returns array elements larger than a number

// let arr = [8, 9, 10, 1, 2, 3, 4, 5, 6, 7];
// let num = 5;

// // alements larger than a number num
// function getElements(arr, num) {
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > num) {
//       console.log(arr[i]);
//     }
//   }
// }

// getElements(arr, num);

// write a javascript function to extract unique charaters from a string .?

// let str = "abcdabcdefgggh";

// // function to get String with all unique elements
// function getUnique(str) {
//   let ans = "";
//   for (let i = 0; i < str.length; i++) {
//     let currChar = str[i];
//     if (ans.indexOf(currChar) == -1) {
//       //if current character is not added, then add it in ans.

//       //otherwise it is a duplicate.
//       ans += currChar;
//     }
//   }
//   return ans;
// }

// getUnique(str);

// let country = ["Australia", "Germany", "United States of America"];

// function longestName(country) {
//   let ansIdx = 0;
//   for (i = 0; i < country.length; i++) {
//     let ansLen = country[ansIdx].length;
//     let currLen = country[i].length;
//     if (currLen > ansLen) {
//       ansIdx = i;
//     }
//   }
//   return country[ansIdx];
// }
// longestName(country);
// console.log("longest country name :", longestName(country));

// Write a JavaScript function to count the number of vowels in string argument.!

// let str = "apnacollege";

// function countVowels(str) {
//   let count = 0;
//   for (let i = 0; i < str.length; i++) {
//     let char = str.charAt(i).toLowerCase(); // Convert to lowercase for case-insensitivity
//     if (
//       char == "a" ||
//       char == "e" ||
//       char == "i" ||
//       char == "o" ||
//       char == "u"
//     ) {
//       count++;
//     }
//   }
//   return count;
// }

// let vowelCount = countVowels(str);
// console.log("Number of vowels:", vowelCount); // Output: Number of vowels: 5

// Write a JavaScript function to generate a random number within a range (start, end)

let start = 100;
let end = 200;

function generateRandom(start, end) {
  let diff = end - StaticRange;
  return Math.floor(Math.random() * diff) + start;
}
