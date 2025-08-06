const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector("select[name='from']");
const toCurr = document.querySelector("select[name='to']");
const msg = document.querySelector(".msg");
const amountInput = document.querySelector(".amount input");

// Populate dropdowns with currency codes from codes.js
for (let select of dropdowns) {
  for (let currCode in countryList) {
    const option = document.createElement("option");
    option.value = currCode;
    option.innerText = currCode;

    if (select.name === "from" && currCode === "USD") {
      option.selected = true;
    } else if (select.name === "to" && currCode === "INR") {
      option.selected = true;
    }

    select.append(option);
  }

  select.addEventListener("change", (e) => {
    updateFlag(e.target);
  });
}

// Set initial flags
updateFlag(fromCurr);
updateFlag(toCurr);

// Function to update flag image
function updateFlag(element) {
  const currCode = element.value;
  const countryCode = countryList[currCode];
  const img = element.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

// Fetch exchange rate and update the UI
async function updateExchangeRate() {
  let amount = parseFloat(amountInput.value);
  if (isNaN(amount) || amount <= 0) {
    amount = 1;
    amountInput.value = "1";
  }

  const from = fromCurr.value.toLowerCase();
  const to = toCurr.value.toLowerCase();
  const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${from}.json`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    const rate = data[from][to];

    if (!rate) {
      msg.innerText = "Currency not supported.";
      return;
    }

    const total = (amount * rate).toFixed(2);
    msg.innerText = `${amount} ${fromCurr.value} = ${total} ${toCurr.value}`;
  } catch (err) {
    console.error("ERROR:", err);
    msg.innerText = "Something went wrong fetching data.";
  }
}

// Button click listener
btn.addEventListener("click", (e) => {
  e.preventDefault();
  updateExchangeRate();
});

// Fetch rate on initial page load
window.addEventListener("load", updateExchangeRate);
