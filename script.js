document.addEventListener("DOMContentLoaded",()=>{
    const expenseform = document.getElementById("expense-form");
    const expenselist = document.getElementById("expense-list");
    const totalAmount = document.getElementById("total-amount");

    let expense=[];
    expenseform.addEventListener("submit",(e)=>{
        e.preventDefault();
        const  name = document.getElementById("expname").value;
        const amount = parseFloat(document.getElementById("expamount").value);
        const category = document.getElementById("category").value;
        const date =  document.getElementById("Date").value;
        const expenses = {id:Date.now(),name,amount,category,date}; 
        expense.push(expenses);
        display(expense);
        updatetotal(expense);
        console.log(expense);
        expenseform.reset();
    });
    function display(expense){
        expenselist.innerHTML="";
        expense.forEach(expense=>{
            const row = document.createElement("tr");
            row.innerHTML =`<td>${expense.name}</td>
            <td>${expense.amount.toFixed(2)}</td>
            <td>${expense.category}</td>
            <td>${expense.date}</td>
            <td><button class="edit-btn" data-id="${expense.id}">Edit</button>
            <button class="delete-btn" data-id="${expense.id}">Delete</button></td>`;
            expenselist.appendChild(row);
        })
    }   
    expenselist.addEventListener("click",(e)=>{
        if(e.target.classList.contains("delete-btn")){
            const id = parseInt(e.target.dataset.id);
            expense = expense.filter(exp=>exp.id !== id);
            display(expense);
            updatetotal(expense);
        }
        if(e.target.classList.contains("edit-btn")){
            const id = parseInt(e.target.dataset.id);
            const exp = expense.find(exp =>exp.id === id);
            document.getElementById("expname").value = exp.name;
            document.getElementById("expamount").value = exp.amount;
            document.getElementById("category").value =exp.category;
            document.getElementById("Date").value = exp.date;
            expense = expense.filter(exp=>exp.id !== id);
            display(expense);
            updatetotal(expense);
        }
    });
    function updatetotal(expense){
        const tot = expense.reduce((sum,exp)=> sum + exp.amount,0);
        totalAmount.textContent = tot.toFixed(2);

    } 
});

