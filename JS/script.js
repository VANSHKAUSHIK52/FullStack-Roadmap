const form=document.getElementById("expenseForm");
const descriptionInput=document.getElementById("description");
const amountInput=document.getElementById("amount");
const expenseList=document.getElementById("expenseList");
const totalElement=document.getElementById("total");

const expenses=[];

function renderExpenses() {
    expenseList.textContent = ""; 
    let total = 0;

    expenses.forEach((expense, index) => {
        total += expense.amount;

        const item = document.createElement("li"); 
        const label = document.createElement("span");
        label.textContent = `${expense.description}: ₹${expense.amount.toFixed(2)}`; 

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function() {
            expenses.splice(index, 1); 
            renderExpenses(); 
        });

        item.append(label, deleteButton); 
        expenseList.append(item);
    });

    totalElement.textContent = total.toFixed(2); 
}

form.addEventListener("submit", function(event) {
    event.preventDefault(); 

    const description = descriptionInput.value.trim(); 
    const amount = Number(amountInput.value); 

    if (!description || !Number.isFinite(amount) || amount <= 0) {
        alert("Enter a description and a positive amount.");
        return;
    }

    expenses.push({ description: description, amount: amount });
    form.reset();
    renderExpenses();
});