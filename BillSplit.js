
const perperson = document.querySelector('#perperson')
const totalAmount = document.querySelector('#TotalAmount');

const reset = document.querySelector('#Reset')
const calculate = document.querySelector('#Calculate')


function tc(){
    const billamount = Number(document.querySelector('#BillAmount').value)

    const tipamount = Number(document.querySelector('#TipAmount').value)

    const people = Number(document.querySelector('#TotalPeople').value)

    const amount = billamount+tipamount
    const individualBill = amount/people

    totalAmount.textContent =  `Total Amount is${amount}`;
    perperson.textContent = `Amount per person: ₹${individualBill}`;

}

calculate.addEventListener('click', tc)


