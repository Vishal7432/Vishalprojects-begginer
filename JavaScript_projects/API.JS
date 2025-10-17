let url = "https://catfact.ninja/fact";

let url2 = "https://dog.ceo/api/breeds/image/random";

// fetch(url)
//   .then((resposnse) => {
//     // console.log(resposnse);
//     return resposnse.json();
//   })
//   .then((data) => {
//     console.log("data1 =", data.fact);
//     return fetch(url);
//   })
//   .then((resposnse) => {
//     return resposnse.json();
//   })
//   .then((data2) => {
//     console.log("data2", data2.fact);
//   })
//   .catch((err) => {
//     console.log("ERROR-", err);
//   });

// let button = document.querySelector("button");
// button.addEventListener("click", button);
// button.innerText;

// let btn = document.querySelector("button");
// btn.addEventListener("click", async () => {
//   let fact = await getFacts();
//   console.log(fact);
//   let p = document.querySelector("#result");
//   p.innerText = fact;
// });

// async function getFacts() {
//   try {
//     let res = await axios.get(url);
//     return res.data.fact;
//   } catch (e) {
//     console.log("error - ", e);
//     return "No fact found";
//   }
// }

let btn = document.querySelector("button");
btn.addEventListener("click", async () => {
  let link = await getImage();
  console.log(link);
  let img = document.querySelector("#result");
  img.setAttribute("src", link);
});

async function getImage() {
  try {
    let res = await axios.get(url2);
    return res.data.message;
  } catch (e) {
    console.log("error - ", e);
    return "No image found";
  }
}
