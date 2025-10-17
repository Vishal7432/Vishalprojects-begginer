h1 = document.querySelector("h1");

function changeColor(color, delay) {
  return new Promise((resolve, rejcted) => {
    setTimeout(function () {
      h1.style.color = color;
      resolve("color changed");
    }, delay);
  });
}

changeColor("red", 1000)
  .then(() => {
    console.log("red color was completed");
    return changeColor("orange", 1000);
  })
  .then(() => {
    console.log("orange color was completed");
    return changeColor("green", 1000);
  })
  .then(() => {
    console.log("green color was completed");
  });

// changeColor("red", 1000, function () {
//   changeColor("orange", 1000, function () {
//     changeColor("green", 1000, function () {
//       changeColor("blue", 1000);
//     });
//   });
// });

// h1.style.color = "green";

// setTimeout(function () {
//   h1.style.color = "red";
// }, 1000);

// setTimeout(function () {
//   h1.style.color = "orange";
// }, 2000);

// setTimeout(function () {
//   h1.style.color = "green";
// }, 3000);

// function saveDb(data, success, failure) {
//   let internetSpeed = Math.floor(Math.random() * 10) + 1;
//   if (internetSpeed > 4) {
//     success();
//   } else {
//     failure();
//   }
// }
// saveDb(
//   "Apna college :",
//   function () {
//     console.log(" Success : Your data was saved ");
//     saveDb(
//       "Hello world",
//       function () {
//         console.log("success2 : data2 was saved");
//       },
//       function () {
//         console.log("failure2 : Weak2 connetion ");
//       }
//     );
//   },
//   function () {
//     console.log("failure: Weak connection. data not saved");
//   }
// );

// function saveDb(data) {
//   return new Promise((success, failure) => {
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if (internetSpeed > 4) {
//       success("Success : data was saved");
//     } else {
//       failure("failure : weak connection");
//     }
//   });
// }
// // let request = saveDb("Apna college");
// // request

// saveDb("Apna college")
//   .then(() => {
//     console.log("data1 saved");
//     saveDb("helloworld").then(() => {
//       console.log("data2 saved2");
//     });
//   })
//   .catch(() => {
//     console.log("promise was rejected");
//   });
