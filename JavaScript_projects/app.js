// let smallImages = document.getElementsByClassName("oldImg");

// for (let i = 0; i < smallImages.length; i++) {
//   smallImages[i].src = "assets/spiderman_img.png";
//   console.log(`value of image no. ${i} is changed`);
//

// console.dir(document.querySelectorAll("div a"));

// let links = document.querySelectorAll(".box a");

// for (let i = 0; i < links.length; i++) {
//   links[i].style.color = "green";
// }

let para1 = document.createElement("p");
para1.innerHTML = "Hey I`m red!";
document.querySelector("body").append(para1);
para1.classList.add("red");

let tag3 = document.createElement("h3");
tag3.innerHTML = "I`m a blue h3!";
document.querySelector("body").append(tag3);
tag3.classList.add("blue");

let div = document.createElement("div");
let h1 = document.createElement("h1");
let para2 = document.createElement("p");

h1.innerText = "i`m in a div";
para2.innerText = "ME TOO";

div.append(h1);
div.append(para2);
div.classList.add("box");

document.querySelector("body").append(div);

let button = document.createElement("button");
let input = document.createElement("input");
button.innerHTML = "click me";
document.querySelector("body").append(input);
document.querySelector("body").append(button);
button.classList.add("buttom");

button.setAttribute("id", "btn");
input.setAttribute("placeholder", "username");
