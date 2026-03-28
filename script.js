let selected = 0;

let tipbtns = document.querySelectorAll(".ca");
let custom = document.querySelector(".f");

let bill = document.querySelector("#bill");
let tipS = document.querySelector(".tipS");
let tot = document.querySelector(".tot");
let num = document.querySelector("#num");
let error = document.querySelector(".error");
let reset = document.querySelector(".reset");
let on = false;

function calculate() {
  let bi = parseFloat(bill.value);
  let no = parseFloat(num.value);
  let tip = parseFloat(selected);
  if (bi > 0 && no > 0) {
    const totalTip = bi * (tip / 100);
    const tipPerPerson = totalTip / no;
    const totalPerPerson = (bi + totalTip) / no;
    tipS.textContent = tipPerPerson.toFixed(2);
    tot.textContent = totalPerPerson.toFixed(2);
  } else if ((bi > 0 && no <= 0) || num.value === "") {
    error.classList.remove("hidden");
    num.classList.add("outline");
  } else {
    error.classList.add("hidden");
    num.classList.remove("outline");
  }
}

bill.addEventListener("input", (e) => {
  calculate();
});
num.addEventListener("input", () => {
  calculate();
});
tipbtns.forEach((a) => {
  a.addEventListener("click", (e) => {
    selected = parseFloat(e.target.innerText);
    on = true;
    tipbtns.forEach((a) => {
      a.style.background = "hsl(183, 100%, 15%)";
    });
    a.style.background = "hsl(172, 67%, 45%)";

    calculate();
  });
});
custom.addEventListener("click", () => {
  if (!custom.querySelector(".cus")) {
    custom.innerHTML = "<input type='number' class='cus'>";

    custom.querySelector(".cus").focus();
    custom.querySelector(".cus").addEventListener("input", (e) => {
      on = false;
      if (on === false) {
        tipbtns.forEach((a) => {
          a.style.background = "hsl(183, 100%, 15%)";
        });
        selected = 0;
        selected = parseFloat(e.target.value);
        calculate();
      }
    });
  }
});
reset.addEventListener("click", () => {
  selected = 0;
  bill.value = 0;
  num.value = 1;
  tot.textContent = "$0.00";
  tipS.textContent = "$0.00";
});
