// --- Application State ---
let balance       = 125000;   // Starting balance in ₹
let totalDeposit  = 0;
let totalWithdraw = 0;
let txnCount      = 0;
 
// --- DOM Elements ---
const balanceEl      = document.getElementById("balance");
const feedbackEl     = document.getElementById("feedback");
const historyList    = document.getElementById("history-list");
const totalDepEl     = document.getElementById("total-deposit");
const totalWithEl    = document.getElementById("total-withdraw");
const txnCountEl     = document.getElementById("txn-count");
const lastUpdatedEl  = document.getElementById("last-updated");
const amountInput    = document.getElementById("amount");
 
// =========================================
//  HELPER: Format number as Indian currency
//  e.g. 125000 → "1,25,000.00"
// =========================================
function formatINR(amount) {
  return amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}
 
// =========================================
//  HELPER: Get current time as a string
//  e.g. "14:35:02"
// =========================================
function getTime() {
  return new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}
 
// =========================================
//  HELPER: Show a feedback message
//  type = "success" or "error"
// =========================================
function showFeedback(message, type) {
  feedbackEl.textContent   = message;
  feedbackEl.className     = `feedback ${type}`;  // apply colour class
 
  // Auto-hide the message after 3 seconds
  setTimeout(() => {
    feedbackEl.className = "feedback hidden";
  }, 3000);
}
 
// =========================================
//  HELPER: Update the balance display
// =========================================
function updateBalance() {
  balanceEl.textContent     = formatINR(balance);
  totalDepEl.textContent    = "₹" + formatINR(totalDeposit);
  totalWithEl.textContent   = "₹" + formatINR(totalWithdraw);
  txnCountEl.textContent    = txnCount;
  lastUpdatedEl.textContent = getTime();
}
 
// =========================================
//  HELPER: Add a row to Transaction History
// =========================================
function addHistoryItem(type, amount) {
  // Remove "No transactions yet" placeholder if present
  const empty = historyList.querySelector(".empty-state");
  if (empty) empty.remove();
 
  // Create list item
  const li = document.createElement("li");
  li.className = "history-item";
 
  // Choose icon and colour based on transaction type
  const isDeposit = type === "deposit";
  const dotClass  = isDeposit ? "dot-deposit"  : "dot-withdraw";
  const amtClass  = isDeposit ? "amount-deposit" : "amount-withdraw";
  const icon      = isDeposit ? "＋" : "－";
  const sign      = isDeposit ? "+"  : "−";
 
  // Build the HTML for this item
  li.innerHTML = `
    <div class="history-left">
      <div class="history-dot ${dotClass}">${icon}</div>
      <div>
        <div class="history-type">${type}</div>
        <div class="history-time">${getTime()}</div>
      </div>
    </div>
    <div class="history-amount ${amtClass}">
      ${sign} ₹${formatINR(amount)}
    </div>
  `;
 
  // Add to the top of the list (newest first)
  historyList.prepend(li);
}
 
// =========================================
//  ACTION: Deposit money
// =========================================
function deposit() {
  // Read and validate the input value
  const amount = parseFloat(amountInput.value);
 
  if (isNaN(amount) || amount <= 0) {
    showFeedback("⚠ Please enter a valid amount greater than ₹0.", "error");
    return;
  }
 
  // Update state
  balance      += amount;
  totalDeposit += amount;
  txnCount++;
 
  // Update UI
  updateBalance();
  addHistoryItem("deposit", amount);
  showFeedback(`✔ ₹${formatINR(amount)} deposited successfully!`, "success");
 
  // Clear input
  amountInput.value = "";
}
 
// =========================================
//  ACTION: Withdraw money
// =========================================
function withdraw() {
  const amount = parseFloat(amountInput.value);
 
  if (isNaN(amount) || amount <= 0) {
    showFeedback("⚠ Please enter a valid amount greater than ₹0.", "error");
    return;
  }
 
  // Check for sufficient balance
  if (amount > balance) {
    showFeedback("✘ Insufficient balance. Please enter a lower amount.", "error");
    return;
  }
 
  // Update state
  balance       -= amount;
  totalWithdraw += amount;
  txnCount++;
 
  // Update UI
  updateBalance();
  addHistoryItem("withdrawal", amount);
  showFeedback(`✔ ₹${formatINR(amount)} withdrawn successfully!`, "success");
 
  // Clear input
  amountInput.value = "";
}
 
// =========================================
//  ACTION: Clear all history
// =========================================
function clearHistory() {
  historyList.innerHTML = `<li class="empty-state">No transactions yet.</li>`;
}
 
// =========================================
//  Allow pressing "Enter" to trigger deposit
// =========================================
amountInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") deposit();
});
 
// =========================================
//  Initialise the display on page load
// =========================================
updateBalance();
