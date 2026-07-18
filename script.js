const totalBudget = document.getElementById('budget');
const totalExpense = document.getElementById('expenses');
const totalBalance = document.getElementById('balance');
const budgetAmount = document.getElementById('budget-amount');
const setBudget = document.getElementById('set-budget');
const addExpense = document.getElementById('add-expense');
const expenseName = document.getElementById('expense-name');
const expenseCategory = document.getElementById('expense-category');
const expenseAmount = document.getElementById('expense-amount');
const expenseList = document.getElementById("expense-list");
const expensesData = document.getElementById('expenses-data');

let budgetInfo = parseFloat(localStorage.getItem('savedBudget')) || 0;
let expensesInfos = JSON.parse(localStorage.getItem('expensesInfos')) || [];

setBudget.addEventListener('click', () => {
    const budgetValue = parseFloat(budgetAmount.value);
    if (isNaN(budgetValue) || budgetValue <= 0) {
        alert('Please enter a positive number.');
        return;
    }
    budgetInfo = budgetValue;
    localStorage.setItem("savedBudget", budgetInfo);
        
    budgetAmount.value = '';
    updateUI();
})

addExpense.addEventListener('click', () => {
    const name = expenseName.value.trim();
    const category = expenseCategory.value;
    const amount = parseFloat(expenseAmount.value);
				
    if (name === "" || category === "" || isNaN(amount) || amount <= 0) {
        alert('Please enter a valid data.')
       return;
    }

    const newExpense = { name, category, amount };
    expensesInfos.push(newExpense);
    localStorage.setItem("expensesInfos", JSON.stringify(expensesInfos));
    form.reset();
    updateUI();
})

function deleteExpense(index) {
    expensesInfos.splice(index, 1);
    localStorage.setItem("expensesInfos", JSON.stringify(expensesInfos));
    updateUI();
}

expenseList.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete-btn")) {
        const index = event.target.dataset.index;
        deleteExpense(index);
    }
});

function updateUI() {
    expenseList.innerHTML = "";
    expensesInfos.forEach((expense, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${expense.name}</td>
            <td>${expense.category}</td>
            <td>$${expense.amount.toFixed(2)}</td>
            <td>
                <button class="delete-btn" data-index="${index}">X</button>
            </td>
        `;
      expenseList.appendChild(tr);
    });

    const totalExpenses = expensesInfos.reduce((a, b) => a + b.amount, 0);
    const remainingBalance = budgetInfo - totalExpenses;

    totalBudget.textContent = budgetInfo.toFixed(2);
    totalExpense.textContent = totalExpenses.toFixed(2);
    totalBalance.textContent = remainingBalance.toFixed(2);

    if (remainingBalance < 0) {
        totalBalance.style.color = 'red';
    } else {
        totalBalance.style.color = 'green';
    }
    localStorage.setItem("expensesInfos", JSON.stringify(expensesInfos));
}

document.addEventListener('DOMContentLoaded', () => {
    updateUI();
    budgetAmount.focus();
});
