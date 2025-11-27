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

const mainTitle = document.createElement("h3");
mainTitle.innerText = "Number Bank";

const oddList = document.createElement("ul");
const evenList = document.createElement("ul");

const oddTitle = document.createElement("h3");
oddTitle.innerText = "Odd Numbers";

const evenTitle = document.createElement("h3");
evenTitle.innerText = "Even Numbers";

numBank.forEach((item) => {
  const li = document.createElement("li");
  li.innerText = item;

  if (item % 2 === 1) {
    oddList.appendChild(li);
  } else {
    evenList.appendChild(li);
  }
});

const app = document.querySelector("#app");

app.appendChild(mainTitle);
app.appendChild(numberBank);
app.appendChild(oddTitle);
app.appendChild(oddList);

app.appendChild(evenTitle);
app.appendChild(evenList);

const form = document.createElement("form");

const label = document.createElement("label");
label.innerText = "Enter a number (1–1000): ";
label.setAttribute("for", "numInput");

const input = document.createElement("input");
input.type = "number";
input.id = "numInput";
input.min = "1";
input.max = "1000";
input.required = true;

const submitBtn = document.createElement("button");
submitBtn.innerText = "Add Number";
submitBtn.type = "submit";

form.appendChild(label);
form.appendChild(input);
form.appendChild(submitBtn);

app.appendChild(form);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const value = parseInt(input.value);

  if (isNaN(value) || value < 1 || value > 1000) {
    alert("Please enter a valid number between 1 and 1000.");
    return;
  }
  numBank.push(value);

  const liBank = document.createElement("li");
  liBank.innerText = value;
  numberBank.appendChild(liBank);

  const li = document.createElement("li");
  li.innerText = value;

  if (value % 2 === 0) {
    evenList.appendChild(li);
  } else {
    oddList.appendChild(li);
  }
  input.value = "";
});

/*const form = document.querySelector("#numberForm");
const numberInput = document.querySelector("#numberInput");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const value = Number(numberInput.value);
  numberInput.value = ""; // clear input

  if (isNaN(value)) return;

  // Add to number bank
  numBank.push(value);

  // Create <li> for Number Bank list
  const li = document.createElement("li");
  li.innerText = value;
  numberBank.appendChild(li);

  // Sort into odd/even lists
  const newLi = document.createElement("li");
  newLi.innerText = value;

  if (value % 2 === 0) {
    evenList.appendChild(newLi);
  } else {
    oddList.appendChild(newLi);
  }
});
*/

//document.querySelector("#app").appendChild(oddList);
//document.querySelector("#app").appendChild(evenList);

//console.log(numBank);
