document.getElementById("add-money-btn").addEventListener("click", function () {

    const bankAccount = getValueFromInput("add-money-bank");
    if (bankAccount == "Select Bank") {
        alert("Please select a bank");
        return;
    }

    const accno = getValueFromInput("add-money-number");
    if (accno.length != 11) {
        alert("Invalid accno");
        return;
    }

    const amount = getValueFromInput("add-money-amount");
    const CurrentBalance = getBalance();
    const newBalance = CurrentBalance + Number(amount);

    const pin = getValueFromInput("add-money-pin")
    if (pin == "1234") {
        alert(`Add money successfully from ${bankAccount} at ${new Date()}`);
        setBalance(newBalance);
    }
    else {
        alert("Invalid pin");
        return;
    }

})