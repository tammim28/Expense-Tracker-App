const transaction_form = document.getElementById("transactionForm");
const transaction_list = document.getElementById("transactionList");
const total_balance = document.getElementById("totalBalance");
const total_income = document.getElementById("totalIncome");
const total_expense = document.getElementById("totalExpense");

function updateList(type, amount, date, category){
    const itemEl = document.createElement("li");
    const iconEl = document.createElement("div");
    const detailsEl = document.createElement("div");
    const nameEl = document.createElement("div");
    const dateEl = document.createElement("div");
    const amountEl = document.createElement("div");
    const deleteEl = document.createElement("button");

    itemEl.classList.add("transaction-item");
    iconEl.classList.add("transaction-icon");
    detailsEl.classList.add("transaction-details");
    nameEl.classList.add("transaction-name");
    dateEl.classList.add("transaction-date");
    amountEl.classList.add("transaction-amount");
    deleteEl.classList.add("transaction-delete");

    iconEl.innerText = type === "income" ? "↑" : "↓";
    iconEl.classList.add(type === "income" ? "income" : "expense");

    nameEl.innerText = category;
    dateEl.innerText = new Date(date).toLocaleDateString("en-US", {
        month : "short",
        day : "numeric",
        year : "numeric",
    })

    amountEl.innerText = (type === "income" ? "+" : "-") + "$" + amount;
    amountEl.classList.add(type === "income" ? "income" : "expense");
    
    deleteEl.innerText = "x";
}

transaction_form.addEventListener("submit", function(event){
    event.preventDefault();
    const type = event.target.type.value;
    const amount = event.target.amount.value;
    const date = event.target.date.value;
    const category = event.target.category.value;
    console.log(type, amount, date, category);
})