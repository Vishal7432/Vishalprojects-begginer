// let btn = document.querySelector("button");

// btn.addEventListener("click", function (event) {
//   console.log(event);
//   console.log("button clicked");
// });

// btn.addEventListener("dbclick", function (event) {
//   console.log(event);
//   console.log("button clicked");
// });

let inp = document.querySelector("input");

inp.addEventListener("keydown", function () {
  console.log("key was pressed");
});

// inp.addEventListener("keyup", function () {
//   console.log("key was release");
// });

let form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log(form);

  let user = this.elements[0];
  let password = this.elements[1];

  // let user = document.querySelector("#user");
  // let password = document.querySelector("#password");

  console.log(user.value);
  console.log(password.value);

  alert(`Hi ${user.value}, your password is set to ${password.value}`);
});

let btn = document.querySelector("button");
btn.addEventListener("click", function (event) {
  event.target.style.backgroundColor = "green";
});

window.addEventListener("load", function (event) {
  console.log("page is fully loaded");
});
