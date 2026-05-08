const apiKey = "YOUR_API_KEY";

const symbolSelect = document.getElementById("symbol");
const refreshBtn = document.getElementById("refresh");
const status = document.getElementById("status");

const currentEl = document.getElementById("current");
const highEl = document.getElementById("high");
const lowEl = document.getElementById("low");

const alertSymbol = document.getElementById("alertSymbol");
const alertPrice = document.getElementById("alertPrice");
const alertMsg = document.getElementById("alertMsg");

let alertData = null;

// 🔥 FETCH DATA
async function fetchStock(symbol) {
  try {
    status.textContent = "Loading...";

    const res = await fetch(
      `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`,
    );

    const data = await res.json();

    const quote = data["Global Quote"];

    if (!quote) throw "Error";

    const price = quote["05. price"];
    const high = quote["03. high"];
    const low = quote["04. low"];

    currentEl.textContent = `$${price}`;
    highEl.textContent = `$${high}`;
    lowEl.textContent = `$${low}`;

    status.textContent = "";

    checkAlert(price);
  } catch {
    status.textContent = "Failed to fetch stock data.";
  }
}

// 🔥 ALERT CHECK
function checkAlert(price) {
  if (!alertData) return;

  if (
    (alertData.type === "above" && price >= alertData.price) ||
    (alertData.type === "below" && price <= alertData.price)
  ) {
    alert("🚨 Price Alert Triggered!");
  }
}

// 🔥 REFRESH BUTTON
refreshBtn.addEventListener("click", () => {
  fetchStock(symbolSelect.value);
});

// 🔥 SET ALERT
document.getElementById("setAlert").addEventListener("click", () => {
  const symbol = alertSymbol.value;
  const price = alertPrice.value;
  const type = document.querySelector("input[name='type']:checked").value;

  if (!symbol || !price) {
    alertMsg.textContent = "Enter valid inputs!";
    return;
  }

  alertData = {
    symbol,
    price: Number(price),
    type,
  };

  alertMsg.textContent = "✅ Alert set successfully!";
});

// 🔥 CLEAR
document.getElementById("clear").addEventListener("click", () => {
  alertSymbol.value = "";
  alertPrice.value = "";
  alertMsg.textContent = "";
});

// 🔥 DARK MODE
const toggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggle.checked = true;
}

toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");

  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light",
  );
});
