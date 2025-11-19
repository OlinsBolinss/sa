// document
// getElementById
// let
// const
// addEventListener
// click
// function
// value

console.log("JS loaded");

const amountInput = document.getElementById("amount");
const currencyToSelect = document.getElementById("currency-to");
const button = document.getElementById("convert");
const outputContainer = document.getElementById("output");
const history = document.getElementById("history");

button.addEventListener("click", convertCurrency);

function convertCurrency() {
    let rate = 0;

    if (currencyToSelect.value === "USD") {
        rate = 1.1326;
    }

    if (currencyToSelect.value === "GBP") {
        rate = 0.8626;
    }

    const result = amountInput.value * rate;
    outputContainer.innerHTML = result;

    const li = document.createElement("li");
    li.textContent = `${amountInput.value} → ${result} ${currencyToSelect.value}`;
    history.appendChild(li);
}