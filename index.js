let numBank = [];

let i = 0;
const fillBank = (input) => {
  for (i = 0; i < input; i++) {
    const rng = Math.floor(Math.random() * 1001);
    numBank.push(rng);
  }
};

fillBank(10);
const numberBank = document.createElement("ul");

numBank.forEach((item) => {
  const li = document.createElement("li");
  li.innerText = item;
  numberBank.appendChild(li);
});
document.querySelector("#app").appendChild(numberBank);

//console.log(numBank);
